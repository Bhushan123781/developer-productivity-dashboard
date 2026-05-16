from flask import Flask, send_from_directory, jsonify
from flask_cors import CORS
from routes.upload import upload_bp
import os

# Serve React build if it exists, otherwise API-only mode
STATIC_FOLDER = os.path.join(os.path.dirname(__file__), "static")

app = Flask(__name__, static_folder=STATIC_FOLDER, static_url_path="")
CORS(app)

app.register_blueprint(upload_bp)


@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_react(path):
    # API routes are handled by blueprints above
    static_dir = app.static_folder
    if static_dir and os.path.exists(static_dir):
        target = os.path.join(static_dir, path)
        if path and os.path.exists(target):
            return send_from_directory(static_dir, path)
        index = os.path.join(static_dir, "index.html")
        if os.path.exists(index):
            return send_from_directory(static_dir, "index.html")
    return jsonify({"error": "Not found", "hint": "Run 'npm run build' in client/ and copy dist/ to server/static/"}), 404


if __name__ == "__main__":
    print("\n" + "="*55)
    print("  Flask API running at: http://localhost:5000")
    print("  POST /upload  — upload Excel workbook")
    print("  GET  /health  — health check")
    if os.path.exists(STATIC_FOLDER):
        print("  GET  /        — React dashboard (static build)")
    else:
        print("  NOTE: No static/ folder found.")
        print("  React dev server: cd client && npm run dev")
    print("="*55 + "\n")
    app.run(debug=True, port=5000, host="0.0.0.0")
