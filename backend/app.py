import json
import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv

from database import get_connection, initialize_database
from ai_recommendation import generate_recommendations

load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])
initialize_database()


@app.get("/")
def home():
    return jsonify({
        "message": "Welcome to GiftFinder AI Backend!",
        "status": "Running"
    })


@app.get("/api/health")
def health():
    return jsonify({
        "success": True,
        "message": "GiftFinder AI backend is working!",
        "database": "SQLite initialized",
        "ai_mode": "Gemini" if os.getenv("GEMINI_API_KEY", "").strip() else "Demo (API key not configured)"
    })


@app.post("/api/recommend")
def recommend():
    data = request.get_json(silent=True) or {}
    required = ["occasion", "relationship", "age", "budget", "interests"]
    missing = [field for field in required if data.get(field) in (None, "")]
    if missing:
        return jsonify({"error": "Missing required fields: " + ", ".join(missing)}), 400

    try:
        age = int(data["age"])
        budget = float(data["budget"])
        if not 1 <= age <= 120:
            raise ValueError("Age must be between 1 and 120.")
        if budget <= 0:
            raise ValueError("Budget must be greater than zero.")

        preferences = {
            "occasion": str(data["occasion"])[:80],
            "relationship": str(data["relationship"])[:80],
            "age": age,
            "budget": budget,
            "interests": str(data["interests"])[:500],
            "preferences": str(data.get("preferences", ""))[:500]
        }

        recommendations, explanation = generate_recommendations(preferences)
        with get_connection() as connection:
            cursor = connection.execute("""
                INSERT INTO recommendation_history
                (occasion, relationship, age, budget, interests, recommendations)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (
                preferences["occasion"], preferences["relationship"],
                age, budget, preferences["interests"],
                json.dumps(recommendations, ensure_ascii=False)
            ))
            history_id = cursor.lastrowid

        return jsonify({
            "success": True,
            "history_id": history_id,
            "explanation": explanation,
            "recommendations": recommendations
        })
    except ValueError as error:
        return jsonify({"error": str(error)}), 400
    except Exception as error:
        app.logger.exception("Recommendation generation failed")
        return jsonify({
            "error": "Recommendation generation failed. Check your Gemini API key, model setting, and backend terminal."
        }), 500


@app.get("/api/history")
def history():
    with get_connection() as connection:
        rows = connection.execute("""
            SELECT id, occasion, relationship, age, budget, interests,
                   recommendations, created_at
            FROM recommendation_history
            ORDER BY id DESC LIMIT 30
        """).fetchall()

    items = []
    for row in rows:
        item = dict(row)
        item["recommendations"] = json.loads(item["recommendations"])
        items.append(item)
    return jsonify({"success": True, "history": items})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
