from __future__ import annotations

import os
import sqlite3
from contextlib import closing
from pathlib import Path

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

DB_PATH = Path(os.getenv("DB_PATH", "/data/notes.db"))
app = FastAPI(title="Notes API", version="1.0.0")


class NoteCreate(BaseModel):
    text: str = Field(min_length=1, max_length=500)


def connect() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize() -> None:
    with closing(connect()) as connection:
        connection.execute(
            "CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL)"
        )
        connection.commit()


@app.on_event("startup")
def startup() -> None:
    initialize()


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/notes")
def list_notes() -> list[dict[str, object]]:
    with closing(connect()) as connection:
        rows = connection.execute("SELECT id, text FROM notes ORDER BY id DESC").fetchall()
    return [dict(row) for row in rows]


@app.post("/api/notes", status_code=201)
def create_note(note: NoteCreate) -> dict[str, object]:
    with closing(connect()) as connection:
        cursor = connection.execute("INSERT INTO notes(text) VALUES (?)", (note.text,))
        connection.commit()
        note_id = cursor.lastrowid
    if note_id is None:
        raise HTTPException(status_code=500, detail="Falha ao criar a nota")
    return {"id": note_id, "text": note.text}
