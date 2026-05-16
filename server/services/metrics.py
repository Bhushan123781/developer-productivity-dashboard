import pandas as pd
import numpy as np


def calculate_lead_time(pull_requests, deployments):
    """Average time from PR OpenDate to successful DeployDate in days."""
    try:
        merged_prs = pull_requests[pull_requests["MergeDate"].notna()].copy()
        successful_deployments = deployments[deployments["Status"].str.lower() == "success"].copy()

        merged = successful_deployments.merge(merged_prs, on="PRID", how="inner")

        if merged.empty:
            return 0.0

        merged["OpenDate"] = pd.to_datetime(merged["OpenDate"])
        merged["DeployDate"] = pd.to_datetime(merged["DeployDate"])

        merged["lead_time"] = (merged["DeployDate"] - merged["OpenDate"]).dt.days
        return round(float(merged["lead_time"].mean()), 2)
    except Exception:
        return 0.0


def calculate_cycle_time(issues):
    """Average time from Issue StartDate to DoneDate in days."""
    try:
        done_issues = issues[issues["Status"].str.lower() == "done"].copy()
        done_issues = done_issues[done_issues["DoneDate"].notna()]

        if done_issues.empty:
            return 0.0

        done_issues["StartDate"] = pd.to_datetime(done_issues["StartDate"])
        done_issues["DoneDate"] = pd.to_datetime(done_issues["DoneDate"])
        done_issues["cycle_time"] = (done_issues["DoneDate"] - done_issues["StartDate"]).dt.days
        return round(float(done_issues["cycle_time"].mean()), 2)
    except Exception:
        return 0.0


def calculate_bug_rate(bugs, issues):
    """Production bugs / completed issues * 100."""
    try:
        prod_bugs = bugs[bugs["ProductionBug"].astype(str).str.lower().isin(["true", "1", "yes"])]
        completed_issues = issues[issues["Status"].str.lower() == "done"]

        if len(completed_issues) == 0:
            return 0.0

        rate = (len(prod_bugs) / len(completed_issues)) * 100
        return round(float(rate), 2)
    except Exception:
        return 0.0


def calculate_deployment_frequency(deployments):
    """Total successful deployments."""
    try:
        successful = deployments[deployments["Status"].str.lower() == "success"]
        return int(len(successful))
    except Exception:
        return 0


def calculate_pr_throughput(pull_requests):
    """Total merged pull requests."""
    try:
        merged = pull_requests[pull_requests["MergeDate"].notna()]
        return int(len(merged))
    except Exception:
        return 0


def calculate_per_developer_metrics(developer_id, developers, issues, pull_requests, deployments, bugs):
    """Calculate all metrics for a specific developer."""
    dev_row = developers[developers["DeveloperID"] == developer_id]
    dev_name = dev_row["Name"].values[0] if not dev_row.empty else f"Developer {developer_id}"
    dev_team = dev_row["Team"].values[0] if not dev_row.empty else "Unknown"

    dev_issues = issues[issues["DeveloperID"] == developer_id]
    dev_prs = pull_requests[pull_requests["DeveloperID"] == developer_id]
    dev_bugs = bugs[bugs["DeveloperID"] == developer_id]

    pr_ids = dev_prs["PRID"].tolist()
    dev_deployments = deployments[deployments["PRID"].isin(pr_ids)]

    lead_time = calculate_lead_time(dev_prs, dev_deployments)
    cycle_time = calculate_cycle_time(dev_issues)
    bug_rate = calculate_bug_rate(dev_bugs, dev_issues)
    deploy_freq = calculate_deployment_frequency(dev_deployments)
    pr_throughput = calculate_pr_throughput(dev_prs)

    return {
        "developerID": int(developer_id),
        "developer": dev_name,
        "team": dev_team,
        "metrics": {
            "leadTime": lead_time,
            "cycleTime": cycle_time,
            "bugRate": bug_rate,
            "deploymentFrequency": deploy_freq,
            "prThroughput": pr_throughput
        }
    }


def generate_trend_data(issues, pull_requests, deployments):
    """Generate monthly trend data for charts."""
    try:
        trends = {}

        # Lead time trend
        merged_prs = pull_requests[pull_requests["MergeDate"].notna()].copy()
        successful_dep = deployments[deployments["Status"].str.lower() == "success"].copy()
        lt_merged = successful_dep.merge(merged_prs, on="PRID", how="inner")
        if not lt_merged.empty:
            lt_merged["OpenDate"] = pd.to_datetime(lt_merged["OpenDate"])
            lt_merged["DeployDate"] = pd.to_datetime(lt_merged["DeployDate"])
            lt_merged["lead_time"] = (lt_merged["DeployDate"] - lt_merged["OpenDate"]).dt.days
            lt_merged["month"] = lt_merged["DeployDate"].dt.to_period("M").astype(str)
            lt_trend = lt_merged.groupby("month")["lead_time"].mean().round(2).reset_index()
            trends["leadTime"] = [{"month": r["month"], "value": r["lead_time"]} for _, r in lt_trend.iterrows()]
        else:
            trends["leadTime"] = []

        # Bug rate trend (monthly)
        bugs_df = issues.copy()
        if "FoundDate" in issues.columns:
            pass

        # Deployment trend
        if not successful_dep.empty:
            successful_dep["DeployDate"] = pd.to_datetime(successful_dep["DeployDate"])
            successful_dep["month"] = successful_dep["DeployDate"].dt.to_period("M").astype(str)
            dep_trend = successful_dep.groupby("month").size().reset_index(name="count")
            trends["deployments"] = [{"month": r["month"], "value": int(r["count"])} for _, r in dep_trend.iterrows()]
        else:
            trends["deployments"] = []

        # Cycle time trend
        done_issues = issues[issues["Status"].str.lower() == "done"].copy()
        done_issues = done_issues[done_issues["DoneDate"].notna()]
        if not done_issues.empty:
            done_issues["DoneDate"] = pd.to_datetime(done_issues["DoneDate"])
            done_issues["StartDate"] = pd.to_datetime(done_issues["StartDate"])
            done_issues["cycle_time"] = (done_issues["DoneDate"] - done_issues["StartDate"]).dt.days
            done_issues["month"] = done_issues["DoneDate"].dt.to_period("M").astype(str)
            ct_trend = done_issues.groupby("month")["cycle_time"].mean().round(2).reset_index()
            trends["cycleTime"] = [{"month": r["month"], "value": r["cycle_time"]} for _, r in ct_trend.iterrows()]
        else:
            trends["cycleTime"] = []

        return trends
    except Exception as e:
        return {"leadTime": [], "deployments": [], "cycleTime": []}
