from fastapi import FastAPI
import sqlite3
import database  # Ensure the database is initialized
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

@app.get("/api/visitors")
def get_visitor_count():
    conn = sqlite3.connect('visitors.db')
    cursor = conn.cursor()
    cursor.execute('SELECT count(*) FROM visitors')
    result = cursor.fetchone()
    conn.close()
    return {"count": result[0]}

@app.post("/api/visitors")
def add_visitor():
    conn = sqlite3.connect('visitors.db')
    cursor = conn.cursor()
    cursor.execute("INSERT INTO visitors (visited_at) VALUES (datetime('now'))")
    conn.commit()
    conn.close()
    return get_visitor_count()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500"],  # Adjust this in production for security
    allow_methods=['*']
)