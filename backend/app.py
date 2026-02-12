from flask import Flask, jsonify
from flask_cors import CORS

from routes.patient_routes import patient_bp
from routes.report_routes import report_bp

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}})

app.register_blueprint(patient_bp)
app.register_blueprint(report_bp)

@app.route("/")
def home():
    return jsonify({"status": "Backend running"})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
