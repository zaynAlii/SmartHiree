from quizengine.core.db_eng import engine

from sqlmodel import SQLModel , Session
from typing import Annotated
from fastapi import Depends , HTTPException , status 
import jwt
from jwt.exceptions import InvalidTokenError
from fastapi.security import OAuth2PasswordBearer

class TokenPayload(SQLModel):
    id:int
    username:str


#  Session Dependency !

def Get_Session():
    with Session(engine) as session:
        yield session
    
    
DbDependency=Annotated[Session,Depends(Get_Session)]


schema_bearer=OAuth2PasswordBearer(tokenUrl=f"/api/v1/login/access_token")
Token_Dep=Annotated[str,Depends(schema_bearer)]

def Decode_token(token:Token_Dep):
    ...
    try:
        ... 
             
        payload=jwt.decode(token,"oyehoyebadobadi",algorithms=['HS256'])
        print(payload)
        data:TokenPayload=TokenPayload(**payload)
        
        if not data.id:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid Token , Id not found in Token",
                headers={"WWW-Authenticate":"Bearer"}
            )
                   
        if not data.username:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid Token , username not found in Token",
                headers={"WWW-Authenticate":"Bearer"}
            )           
        
        return data    
        
    except InvalidTokenError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid Token",
            headers={"WWW-Authenticate":"Bearer"}
        ) from e
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid Token",
            headers={"WWW-Authenticate":"Bearer"}
        ) from e    
    
    
GET_TOKEN_DATA=Annotated[TokenPayload,Depends(Decode_token)]        