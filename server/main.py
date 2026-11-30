from fastapi import FastAPI

app = FastAPI()

@app.get("/api/visitors")
def get_visitor_count():
    return {"count": 5}