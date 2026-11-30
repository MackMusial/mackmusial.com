import sqlite3
conn = sqlite3.connect('visitors.db')
conn.execute('CREATE TABLE IF NOT EXISTS visitors (count INTEGER PRIMARY KEY, text TEXT)')
conn.commit()
conn.close()