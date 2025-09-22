from sqlmodel import SQLModel 

from sqlalchemy import Engine 
from app.core.db_settings import engine
from app.core.loging import logConfig
from sqlmodel import Session
from app.init_Data import init_Db_seed

logger=logConfig(__name__)

def createTable(*,engine:Engine):
    
    logger.info("Creating Table ....")
    try :    
      SQLModel.metadata.create_all(engine)
    except Exception as e:
        logger.error(e)
        raise e
    
    
def init_test_db(* ,session:Session,engine:Engine):
    
    try:
        
        logger.info("Create The Table")    
        
        createTable(engine=engine)
        
        # logger.info("Start Seeding the database")
        
        init_Db_seed(session=session)
        
        ...
        
                
    except Exception as e:
        logger.error(f"{e}")
        raise e    
    
def main()->None:
    
    
    logger.info("Initializing The Services")
    
    with Session(engine) as session:
        init_test_db(session=session, engine=engine)
        
        
        
        
    
    
        
    # createTable(engine=engine)    
    
if __name__ =="__main__":

    main()
    
    
    
    
    