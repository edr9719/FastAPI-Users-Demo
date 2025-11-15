from database import SessionLocal, engine, Base
import models

# Create tables
Base.metadata.create_all(bind=engine)

# Add initial users
db = SessionLocal()

initial_users = [
    {"name": "Josh", "website": "www.zerotoknowing.com", "age": 28, "role": "developer"},
    {"name": "Edgar", "website": "www.edgar.com", "age": 28, "role": "Full-stack developer"},
    {"name": "Maya", "website": "www.maya.dev", "age": 31, "role": "Frontend Developer"},
    {"name": "Jamal", "website": "www.jamal.io", "age": 26, "role": "Data Scientist"},
    {"name": "Priya", "website": "www.priyacodes.net", "age": 29, "role": "DevOps Engineer"},
    {"name": "Lucas", "website": "www.lucas.tech", "age": 33, "role": "Backend Developer"}
]

for user_data in initial_users:
    user = models.User(**user_data)
    db.add(user)

db.commit()
db.close()
print("Database initialized with sample data!")