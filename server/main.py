from fastapi import FastAPI
import sqlite3
import database  # Ensure the database is initialized
import time
import psutil
from fastapi.middleware.cors import CORSMiddleware 

app = FastAPI()

app.add_middleware(                                  
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500"],
    allow_methods=['*']
)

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

@app.get("/api/status")
def get_status():
    uptime_seconds = time.time() - psutil.boot_time()
    return {"status": "online", "uptime_seconds": int(uptime_seconds)}
