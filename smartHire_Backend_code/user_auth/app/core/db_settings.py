from sqlmodel import  create_engine 
from app.core.settings import settings

# from sqlalchemy import Engine

connection_STr=settings.DATABASE_URL.replace(
    "postgresql", "postgresql+psycopg"
)



# print("STR  CONNECITONBDNBJNG",connection_STr)

# engine = create_engine(
#     connection_STr,connect_args={} ,pool_recycle=300
# )

print(connection_STr)

# connectionSTR=settings.DATABASE_URL
# print(connectionSTR , type(connectionSTR))

engine = create_engine(connection_STr,connect_args={},pool_recycle=300,echo=True )

# def createTable(engine:)