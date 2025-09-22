import json 
from jose import jwt , JWTError 
# from app.core.security import settings
# from app.core import shared  

# def parse_cors(cors_str:str | list[str]):
def parse_cors(cors:str )->str | list[str]:
    if isinstance(cors,str) and not cors.startswith("["):
        return [cor.strip() for cor in cors.split(",") ] 
    elif isinstance(cors , str | list):
        return cors
        
    raise ValueError(f"{cors}")    
    
    
    
    
    
def Verify_Email_reset_Token(*,token:str):
    ...
    from app.core.settings import settings
    
    try:
        
        ...
        payload=jwt.decode(
        token,settings.VERIFICATION_TOKEN,algorithms=["HS256"]
        )    
        
        return str(payload["sub"])
    except JWTError:
        return None
        


def load_error_json(error_message: str) -> str:
    details = json.loads(error_message.text)
    error_details = details.get("detail")
    return error_details        