from sqlmodel import create_engine
from app.core.app_settings  import setting


# connection_str="postgresql://ziynali938:g6ELKH9OxtqC@ep-wild-breeze-38057863.us-east-2.aws.neon.tech/chat?sslmode=require"
connection_str=setting.DATABASE_URL.replace(
    "postgresql", "postgresql+psycopg"
)

engine = create_engine(connection_str, echo=True)