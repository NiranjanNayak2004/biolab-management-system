from database.db import get_db_connection

def create_report(patient_id, report_date, results):
    conn = get_db_connection()
    cursor = conn.cursor()

    # Create report entry
    cursor.execute(
        "INSERT INTO reports (patient_id, report_date) VALUES (%s, %s)",
        (patient_id, report_date)
    )

    report_id = cursor.lastrowid

    # Insert test results
    for test_id, value in results.items():
        cursor.execute(
            "INSERT INTO report_results (report_id, test_id, result_value) VALUES (%s, %s, %s)",
            (report_id, test_id, value)
        )

    conn.commit()
    conn.close()
