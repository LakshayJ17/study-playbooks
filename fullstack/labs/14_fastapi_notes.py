# Lab 14 · A notes API with FastAPI
#
# What it shows: a small notes API in FastAPI (list, create with validation, get one, delete)
#   with a SQLite database. The same program calls it through TestClient and prints each
#   response, including 201, 204, 404 and 422.
# Run it:  python3 14_fastapi_notes.py
# Needs:   Python 3.11 or newer, then once: pip install -r requirements.txt (FastAPI and httpx, free)
# Stuck? Lesson: https://study-playbooks.vercel.app/fullstack/#lesson-fastapi
import sqlite3
import sys

try:
    from fastapi import Depends, FastAPI, HTTPException
    from fastapi.testclient import TestClient
    from pydantic import BaseModel, Field
except ImportError:
    print("This lab needs FastAPI and httpx. Install them once with:  pip install -r requirements.txt")
    sys.exit(1)

# ---------- The database: one SQLite file kept in memory ----------
# check_same_thread=False because FastAPI runs plain "def" routes on worker threads.
connection = sqlite3.connect(":memory:", check_same_thread=False)
connection.row_factory = sqlite3.Row
connection.execute("CREATE TABLE notes (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, body TEXT NOT NULL)")


def get_db():
    return connection


# ---------- The shapes of the data (Pydantic models) ----------
class NoteIn(BaseModel):
    title: str = Field(min_length=1, max_length=60)
    body: str = Field(default="", max_length=500)


class NoteOut(NoteIn):
    id: int


# ---------- The routes ----------
app = FastAPI(title="Notes API")


@app.get("/notes")
def list_notes(limit: int = 10, db: sqlite3.Connection = Depends(get_db)) -> list[NoteOut]:
    rows = db.execute("SELECT id, title, body FROM notes ORDER BY id LIMIT ?", (limit,)).fetchall()
    return [NoteOut(**dict(row)) for row in rows]


@app.post("/notes", status_code=201)
def create_note(note: NoteIn, db: sqlite3.Connection = Depends(get_db)) -> NoteOut:
    cursor = db.execute("INSERT INTO notes (title, body) VALUES (?, ?)", (note.title, note.body))
    db.commit()
    return NoteOut(id=cursor.lastrowid, title=note.title, body=note.body)


@app.get("/notes/{note_id}")
def get_note(note_id: int, db: sqlite3.Connection = Depends(get_db)) -> NoteOut:
    row = db.execute("SELECT id, title, body FROM notes WHERE id = ?", (note_id,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail=f"Note {note_id} not found")
    return NoteOut(**dict(row))


@app.delete("/notes/{note_id}", status_code=204)
def delete_note(note_id: int, db: sqlite3.Connection = Depends(get_db)) -> None:
    cursor = db.execute("DELETE FROM notes WHERE id = ?", (note_id,))
    db.commit()
    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail=f"Note {note_id} not found")


# ---------- Call the API from this same program ----------
client = TestClient(app)


def show(step, response):
    if not response.content:
        body = "(no body)"
    elif response.status_code == 422:
        first_error = response.json()["detail"][0]
        where = ".".join(str(part) for part in first_error["loc"])
        body = f"{where}: {first_error['msg']}"
    else:
        body = response.json()
    print(f"{step}\n   -> {response.status_code} {body}")


print("Step 1: create two notes")
show("POST /notes  {title: 'Buy milk'}", client.post("/notes", json={"title": "Buy milk", "body": "2 packets from the kirana shop"}))
show("POST /notes  {title: 'Pay hostel fees'}", client.post("/notes", json={"title": "Pay hostel fees", "body": "Rs 12,500 by Friday"}))

print("\nStep 2: read them back")
show("GET /notes", client.get("/notes"))
show("GET /notes?limit=1", client.get("/notes", params={"limit": 1}))
show("GET /notes/2", client.get("/notes/2"))

print("\nStep 3: bad input never reaches our code; FastAPI answers 422")
show("POST /notes  {body only, no title}", client.post("/notes", json={"body": "no title"}))
show("POST /notes  {title: ''}", client.post("/notes", json={"title": ""}))
show("GET /notes/abc", client.get("/notes/abc"))

print("\nStep 4: delete, then look again")
show("DELETE /notes/1", client.delete("/notes/1"))
show("GET /notes/1", client.get("/notes/1"))
show("DELETE /notes/1 (again)", client.delete("/notes/1"))

remaining = client.get("/notes").json()
print(f"\nDone: {len(remaining)} note left, titled '{remaining[0]['title']}'.")
print("Served for real with fastapi dev (from fastapi[standard]), it also shows interactive docs at /docs.")
