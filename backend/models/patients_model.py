from database.db import get_db_connection


def create_patient(name, age, address, gender):
    conn = get_db_connection()
    cursor = conn.cursor()

    # Convert age properly
    age = int(age) if age else None

    cursor.execute("""
        INSERT INTO patients (name, age, address, gender)
        VALUES (%s, %s, %s, %s)
    """, (name, age, address or None, gender or None))

    conn.commit()
    patient_id = cursor.lastrowid
    conn.close()

    return patient_id
