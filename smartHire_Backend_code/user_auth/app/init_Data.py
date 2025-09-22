from sqlmodel import Session,select
from sqlalchemy import Engine
from app.core.loging import logConfig
from app.Models.userModel import User


logger=logConfig(__name__)




def init_Db_seed(session:Session):
    
    ...
    
    # seed the database table with the data  
    
    

def init_db(*,engine:Engine):
    ... 
    
    try:
        with Session(engine)  as session:
            ...
            user:User|None=session.exec(select(User).where(User.name=="zain")).one_or_none()
            if not user:
                logger.info("Database not seeded , Seeding database  ")
                init_Db_seed(session=session)
            
            else :
                logger.info("Database already Seaded ")
                return {"message":"Database already Seaded"}                
    
    except Exception as e:
        logger.error(f"{e}")
        raise e            




def main():
    logger.info("In Initial Data Seeding Script")
    init_db(engine=engine)
    logger.info("Database Seeding Completed!")
    logger.info("Database is Working!")
    logger.info("Backend Database Initial Data Seeding Completed!")


if __name__ =="__main__":
    main()    