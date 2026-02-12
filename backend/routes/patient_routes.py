from flask import Blueprint, request, jsonify
from database.db import get_db_connection

patient_bp = Blueprint("patients", __name__, url_prefix="/api/patients")

@patient_bp.route("/", methods=["POST"])
def add_patient():
    data = request.get_json()

    name = data.get("name")
    age = data.get("age")
    address = data.get("address")
    gender = data.get("gender")

    if not name or not age:
        return jsonify({"error": "Name and Age required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO patients (name, age, address, gender)
        VALUES (%s, %s, %s, %s)
    """, (name, age, address, gender))

    conn.commit()
    patient_id = cursor.lastrowid
    conn.close()

    return jsonify({"patient_id": patient_id}), 201
