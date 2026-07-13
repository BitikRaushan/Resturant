
from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2
from psycopg2.extras import RealDictCursor
import requests

app = Flask(__name__)
# Enable CORS so your React frontend (on port 5173) can talk to Flask (on port 5000)
CORS(app)

# Database Connection
def get_db_connection():
    return psycopg2.connect(
        host="localhost",
        database="querybridge",
        user="postgres",
        password="postgres123",
        port="5432"
    )

@app.route("/api/query", methods=["POST"])
def process_query():
    # 1. Grab the natural language message sent by your React App
    user_data = request.json
    user_message = user_data.get("message", "")
    
    if not user_message:
        return jsonify({"message": "Empty query payload received"}), 400

    try:
        # 2. Instruct Ollama to output ONLY clean SQL text
        system_instructions = (
            "You are a strict PostgreSQL expert translator.\n"
            "Given a user request, translate it into a single clean, valid PostgreSQL string.\n\n"
            
            "DATABASE SCHEMA CONTEXT:\n"
            "You are querying a single table with the following structure:\n"
            "CREATE TABLE employees (\n"
            "    id SERIAL PRIMARY KEY,\n"
            "    name VARCHAR(100),\n"
            "    department VARCHAR(50),\n"
            "    salary INT\n"
            ");\n\n"
            
            "RULES:\n"
            "1. Only use the 'employees' table and the columns listed above (id, name, department, salary).\n"
            "2. Do not include markdown code blocks (no ```sql), do not include explanations, do not use backticks.\n"
            "3. Output ONLY the raw SQL text statement. Never add conversational text.\n"
            "4. If the user asks for 'all employees', generate: SELECT * FROM employees;"
        )

        # 3. Fire the request to your local Ollama endpoint
        ollama_url = "http://localhost:11434/api/generate"
        ollama_payload = {
            "model": "qwen",  # change to your specific local model variant if needed
            "prompt": f"{system_instructions}\n\nUser request: {user_message}",
            "stream": False
        }
        
        ollama_response = requests.post(ollama_url, json=ollama_payload)
        generated_sql = ollama_response.json().get("response", "").strip()
        
        print(f"--- Generated SQL --- \n{generated_sql}\n--------------------")

        # 4. Connect to PostgreSQL and execute the generated query string
        conn = get_db_connection()
        
        # RealDictCursor formats our query rows into dictionaries: {"column_name": "value"}
        cur = conn.cursor(cursor_factory=RealDictCursor)
        cur.execute(generated_sql)
        query_results = cur.fetchall()
        
        cur.close()
        conn.close()

        # 5. Return both items back to the React UI layout
        return jsonify({
            "query": generated_sql,
            "result": query_results
        })

    except Exception as e:
        print(f"Pipeline Execution Failure: {str(e)}")
        return jsonify({"message": f"Execution pipeline broken: {str(e)}"}), 500

if __name__ == "__main__":
    # Runs your Flask server on port 5000 explicitly
    app.run(debug=True, port=5000)