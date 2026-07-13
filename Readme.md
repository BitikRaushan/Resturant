Project Overview
QueryBridge AI is a full-stack AI-powered analytics platform that allows users to interact with a relational database using natural language instead of writing SQL manually.

The system accepts plain English prompts from users, processes them through a secure Flask middleware layer, sends contextual schema information into a locally running Ollama LLM (Qwen model), generates optimized SQL queries, executes them on PostgreSQL, and finally visualizes the returned data dynamically on the frontend UI.

This project demonstrates:

(1)Full-stack system architecture
(2)AI-to-database orchestration
(3)Local LLM integration
(4)Backend security engineering
(5)Dynamic data rendering
(6)Real-time API communication
(7)Schema-aware prompt engineering

🏗️ Complete Technical Architecture:
| Layer           | Technology          |    Responsibility                      |
| --------------- | ------------------- | -------------------------------------- |
| Frontend UI     | React.js (Vite)     | User interaction & table visualization |
| Styling Engine  | Tailwind CSS v4     | Modern responsive UI                   |
| Backend API     | Flask (Python)      | API gateway & request orchestration    |
| AI Engine       | Ollama + Qwen Model | English → SQL translation              |
| Database        | PostgreSQL          | Relational data storage                |
| Database Driver | psycopg2            | PostgreSQL communication               |
| HTTP Client     | Axios               | Frontend-backend communication         |
| CORS Middleware | flask-cors          | Cross-origin communication             |

🧠 System Workflow:

[ User Prompt ]
       ↓
React Frontend
       ↓
Axios HTTP Request
       ↓
Flask Backend API
       ↓
Schema Context Injection
       ↓
Ollama (Qwen Model)
       ↓
Generated SQL Query
       ↓
PostgreSQL Execution
       ↓
Database Result
       ↓
JSON Serialization
       ↓
Dynamic React Table UI
