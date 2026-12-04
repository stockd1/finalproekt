from datetime import datetime, timedelta, timezone
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from pydantic import BaseModel
import jwt

SECRET_KEY = "super-secret-jwt-key"
ALGORITHM = "HS256"

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

# Pydantic схемы
class LoginRequest(BaseModel):
    username: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str

class UserResponse(BaseModel):
    id: int
    username: str
    role: str

class TaskCreate(BaseModel):
    title: str
    description: str

class TaskResponse(BaseModel):
    id: int
    title: str
    description: str
    completed: bool

# Фейковая БД
fake_tasks = [
    {"id": 1, "title": "Изучить React + TypeScript", "description": "Разобраться с типизацией пропсов и хуков", "completed": True},
    {"id": 2, "title": "Настроить Zustand", "description": "Создать типизированный стор для задач", "completed": False},
    {"id": 3, "title": "Подключить FastAPI", "description": "Настроить Axios interceptors для JWT", "completed": False},
]

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(hours=2)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def get_current_user(token: str = Depends(oauth2_scheme)) -> UserResponse:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: Optional[str] = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
        return UserResponse(id=1, username=username, role="student")
    except jwt.PyJWTError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired or invalid")

# Эндпоинты
@app.post("/api/login", response_model=TokenResponse)
def login(data: LoginRequest):
    if data.username == "admin" and data.password == "1234":
        token = create_access_token({"sub": data.username})
        return {"access_token": token, "token_type": "bearer"}
    raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Неверный логин или пароль (используй admin / 1234)")

@app.get("/api/profile", response_model=UserResponse)
def read_profile(current_user: UserResponse = Depends(get_current_user)):
    return current_user

@app.get("/api/tasks", response_model=List[TaskResponse])
def get_tasks():
    return fake_tasks

@app.get("/api/tasks/{task_id}", response_model=TaskResponse)
def get_task(task_id: int):
    for task in fake_tasks:
        if task["id"] == task_id:
            return task
    raise HTTPException(status_code=404, detail="Задача не найдена")

@app.post("/api/tasks", response_model=TaskResponse)
def create_task(task: TaskCreate, current_user: UserResponse = Depends(get_current_user)):
    new_id = max([t["id"] for t in fake_tasks], default=0) + 1
    new_task = {"id": new_id, "title": task.title, "description": task.description, "completed": False}
    fake_tasks.append(new_task)
    return new_task