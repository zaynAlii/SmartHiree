from sqlmodel import create_engine , Session , SQLModel
from quizengine import settings
# connection_Str=str(settings.DATABASE_URL)

connection_str=str(settings.DATABASE_URL).replace(
    "postgresql","postgresql+psycopg"
)


print(connection_str)

engine = create_engine(connection_str , echo=True , pool_recycle=300)

