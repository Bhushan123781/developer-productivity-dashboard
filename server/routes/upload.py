import os
import uuid
from flask import Blueprint, request, jsonify
from utils.excel_parser import parse_workbook
from services.metrics import (
    calculate_per_developer_metrics,
    calculate_lead_time,
    calculate_cycle_time,
    calculate_bug_rate,
    calculate_deployment_frequency,
    calculate_pr_throughput,
    generate_trend_data
)
from services.insights import generate_insights, generate_recommendations

upload_bp = Blueprint("upload", __name__)

UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "..", "uploads")
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@upload_bp.route("/upload", methods=["POST"])
def upload_file():
    filepath = None
    if "file" not in request.files:
        return jsonify({"error": "No file provided"}), 400

    file = request.files["file"]
    if not file.filename.endswith(".xlsx"):
        return jsonify({"error": "Only .xlsx files are supported"}), 400

    filename = f"{uuid.uuid4().hex}.xlsx"
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)

    try:
        developers, issues, pull_requests, deployments, bugs = parse_workbook(filepath)

        # Team-wide metrics
        overall_metrics = {
            "leadTime": calculate_lead_time(pull_requests, deployments),
            "cycleTime": calculate_cycle_time(issues),
            "bugRate": calculate_bug_rate(bugs, issues),
            "deploymentFrequency": calculate_deployment_frequency(deployments),
            "prThroughput": calculate_pr_throughput(pull_requests)
        }

        # Per-developer breakdown
        developer_data = []
        for dev_id in developers["DeveloperID"].unique():
            dev_metrics = calculate_per_developer_metrics(
                dev_id, developers, issues, pull_requests, deployments, bugs
            )
            dev_metrics["insights"] = generate_insights(dev_metrics["metrics"])
            dev_metrics["recommendations"] = generate_recommendations(dev_metrics["metrics"])
            developer_data.append(dev_metrics)

        # Sort by bug rate desc for quick triage
        developer_data.sort(key=lambda x: x["metrics"]["bugRate"], reverse=True)

        # Trend data
        trends = generate_trend_data(issues, pull_requests, deployments)

        # Team-wide insights
        team_insights = generate_insights(overall_metrics)
        team_recommendations = generate_recommendations(overall_metrics)

        return jsonify({
            "overall": {
                "metrics": overall_metrics,
                "insights": team_insights,
                "recommendations": team_recommendations
            },
            "developers": developer_data,
            "trends": trends,
            "summary": {
                "totalDevelopers": len(developers),
                "totalIssues": len(issues),
                "totalPRs": len(pull_requests),
                "totalDeployments": len(deployments),
                "totalBugs": len(bugs)
            }
        })

    except ValueError as e:
        return jsonify({"error": str(e)}), 422
    except Exception as e:
        return jsonify({"error": f"Processing failed: {str(e)}"}), 500
    finally:
        if filepath and os.path.exists(filepath):
            try:
                os.remove(filepath)
            except PermissionError:
                pass


@upload_bp.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})
