from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from sqlmodel import SQLModel, Session, select, create_engine, Field
from pydantic import BaseModel

@asynccontextmanager
async def on_startup(app: FastAPI):
    create_db_and_tables()
    yield

class Todo(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    task: str
    date: str | None = Field(default=None)
    is_completed: bool | None = Field(default=False)

class TodoInput(BaseModel):
    task: str
    date: str

class TodoOutput(BaseModel):
    id: int
    task: str
    date: str | None 

file_url = 'sqlite:///taskmanager.db'
connect_args = {'check_same_thread': False}
engine = create_engine(file_url, connect_args=connect_args)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

async def get_session():
    with Session(engine) as s:
        yield s

app = FastAPI(lifespan=on_startup)

origin = [
    "http://localhost:5173",
    'http://127.0.0.1:5173',
    'http://localhost:3000',
    'http://127.0.0.1:5173',
]

app.add_middleware(
    CORSMiddleware,
    allow_origins= origin,
    allow_credentials= True,
    allow_headers= ['*'],
    allow_methods= ['*']
)

@app.post('/create_task')
async def create_task(todo: TodoInput, session: Session = Depends(get_session)):
    new_todo = Todo(task=todo.task, date=todo.date)

    session.add(new_todo)
    session.commit()
    session.refresh(new_todo)

    return 'Todo added successfully'

@app.get('/get_task', response_model=list[TodoOutput])
async def get_task( session: Session = Depends(get_session)):
    todos = session.exec(select(Todo)).all()

    if not todos:
        return []

    return todos

@app.delete('/delete_taks/{id}')
async def delete_task(id: int, session: Session = Depends(get_session)):
    todo_to_dlt = session.exec(select(Todo).where(Todo.id == id)).first()

    if not todo_to_dlt:
        return 'no todo found with the id'

    session.delete(todo_to_dlt)
    session.commit()

    return 'todo deleted successfully'