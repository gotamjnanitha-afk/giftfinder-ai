import sqlite3
from pathlib import Path

DATABASE_PATH = Path(__file__).with_name("giftfinder.db")


def get_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    with get_connection() as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS recommendation_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                occasion TEXT NOT NULL,
                relationship TEXT NOT NULL,
                age INTEGER NOT NULL,
                budget REAL NOT NULL,
                interests TEXT NOT NULL,
                recommendations TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
