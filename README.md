# FastAPI + React User Management App

A full-stack application with FastAPI backend and React frontend for managing users.

## Features

- Create, Read, Update, Delete (CRUD) operations for users
- SQLite database with SQLAlchemy ORM
- React frontend with Mantine UI components
- RESTful API with FastAPI

## Setup Instructions

### Backend Setup

1. Clone the repository:

```bash
git clone <your-repo-url>
cd FastAPI-CrashCourse
```

2. Create and activate virtual environment:

```bash
python -m venv .venv
source .venv/bin/activate  # On Linux/Mac
# or
.venv\Scripts\activate  # On Windows
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Initialize the database:

```bash
python init_db.py
```

5. Run the FastAPI server:

```bash
uvicorn myapi:app --reload
```

The API will be available at `http://localhost:8000`
API documentation at `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd Front-end
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

- `GET /users` - Get all users
- `GET /users/{user_id}` - Get user by ID
- `POST /users` - Create a new user
- `PUT /users/{user_id}` - Update a user
- `DELETE /users/{user_id}` - Delete a user
- `GET /users/search/?name={name}` - Search user by name

## Technologies Used

### Backend

- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- Uvicorn

### Frontend

- React
- TypeScript
- Mantine UI
- Vite

## Project Structure

```
FastAPI-CrashCourse/
├── myapi.py          # FastAPI application
├── database.py       # Database configuration
├── models.py         # SQLAlchemy models
├── init_db.py        # Database initialization script
├── requirements.txt  # Python dependencies
├── users.db          # SQLite database (generated)
└── Front-end/        # React frontend
    ├── src/
    │   └── App.tsx
    ├── package.json
    └── ...
```
