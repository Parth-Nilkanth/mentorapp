from flask import Flask, request, jsonify
import psycopg2

app = Flask(__name__)

def get_db_connection():
    """Establish and return database connection."""
    try:
        return psycopg2.connect(
            dbname="mentor",
            user="postgres",
            password="root",
            host="localhost"
        )
    except Exception as e:
        print(f"Error connecting to the database: {e}")
        return None

def fetch_mentors(user_interest):
    """
    Fetch mentors from the database based on the user's area of interest.
    Matches skills case-insensitively by converting them to text and using ILIKE.
    """
    try:
        conn = get_db_connection()
        if not conn:
            return []

        cur = conn.cursor()

        query = """
            SELECT name, email, expertise, experience, skills, linkedin
            FROM mentors
            WHERE expertise ILIKE %s OR EXISTS (
                SELECT 1
                FROM unnest(skills) skill
                WHERE skill ILIKE %s
            )
        """
        cur.execute(query, (f"%{user_interest}%", user_interest))
        mentors = cur.fetchall()

        cur.close()
        conn.close()

        return [
            {
                "name": mentor[0],
                "email": mentor[1],
                "expertise": mentor[2],
                "experience": mentor[3],
                "skills": mentor[4],
                "linkedin": mentor[5],
            }
            for mentor in mentors
        ]
    except Exception as e:
        print(f"Error fetching mentors: {e}")
        return []

@app.route('http://localhost:5173/mentor-recommendations', methods=['GET'])
def get_mentors():
    """API endpoint to get mentor recommendations."""
    user_interest = request.args.get('interest')  # Get 'interest' from query parameters
    if not user_interest:
        return jsonify({"error": "Please provide an area of interest"}), 400

    mentors = fetch_mentors(user_interest)
    return jsonify({"mentors": mentors}), 200

if __name__ == '__main__':
    app.run(debug=True,port=4545)
