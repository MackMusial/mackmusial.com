import sqlite3
conn = sqlite3.connect('visitors.db')
conn.execute('CREATE TABLE IF NOT EXISTS visitors  (id INTEGER PRIMARY KEY, visited_at TEXT)')
conn.commit()
conn.close()