from flask import Blueprint, request, jsonify
from models.report_model import create_report
from models.test_model import get_all_tests
from database.db import get_db_connection

report_bp = Blueprint("report", __name__, url_prefix="/api/reports")

@report_bp.route("/tests", methods=["GET"])
def fetch_tests():
    return jsonify(get_all_tests())

@report_bp.route("/<int:patient_id>", methods=["POST"])
def save_report(patient_id):
    data = request.json
    report_date = data.get("report_date")
    results = data.get("results")

    create_report(patient_id, report_date, results)

    return jsonify({"message": "Report saved"}), 201

@report_bp.route("/print/<int:patient_id>", methods=["GET"])
def print_report(patient_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT id, name, age, gender, address
        FROM patients
        WHERE id = %s
    """, (patient_id,))
    patient = cursor.fetchone()

    cursor.execute("""
        SELECT id, report_date
        FROM reports
        WHERE patient_id = %s
        ORDER BY id DESC
        LIMIT 1
    """, (patient_id,))
    report = cursor.fetchone()

    if not report:
        return jsonify({"error": "No report found"}), 404

    cursor.execute("""
        SELECT 
            t.section,
            t.test_name,
            t.normal_min,
            t.normal_max,
            t.unit,
            rr.result_value
        FROM report_results rr
        JOIN tests t ON rr.test_id = t.id
        WHERE rr.report_id = %s
        ORDER BY t.section
    """, (report["id"],))

    results = cursor.fetchall()
    conn.close()

    return jsonify({
        "patient": patient,
        "report_date": report["report_date"],
        "results": results
    })
