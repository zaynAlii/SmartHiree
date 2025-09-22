
from typing import Literal
from pydantic_settings import (
    BaseSettings ,
    SettingsConfigDict
)


class Settings(BaseSettings):
    
    model_config  = SettingsConfigDict(
        env_file=".env",env_ignore_empty=True,extra="ignore"
    )
    API_V1_STR:str="/api/v1"
    DOMAIN:str="localhost:3000"
    SECRET_KEY:str
    ALGORITHM:str
    
    # Environment: local, staging, production
    ENVIRONMENT:Literal["local","staging","production"]="local"
    PROJECT_NAME:str
    DATABASE_URL:str
    BOOTSTRAP_SERVER_KAFKA_URL:str
    
    KAFKA_TOPIC_Account_Created:str
    SCHEMA_REGISTRY_URL:str
        
setting=Settings()

       
   
        
        



