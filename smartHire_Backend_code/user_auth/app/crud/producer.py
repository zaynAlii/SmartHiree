from app.api.deps  import GET_PRODUCER
from confluent_kafka.schema_registry import SchemaRegistryClient
from confluent_kafka.serialization import SerializationContext , MessageField
from confluent_kafka.schema_registry.protobuf import ProtobufSerializer
from app.core.settings  import settings
from fastapi import HTTPException , status
from app.schemas import newuser_pb2
from aiokafka  import AIOKafkaProducer
import uuid
class PRODUCER_CRUD():
    ...
    
    def get_Schema_Registry_client(self):
        try:
            
            schema_reg_client = SchemaRegistryClient({"url": settings.SCHEMA_REGISTRY_URL})
            return schema_reg_client
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"{e}") from e
    
    
    def get_protobuff_Serilizer(self ,*,schema_structure , schemaRegClient:SchemaRegistryClient):
        ...
        try:
                    
            protobuff_serilizer=ProtobufSerializer(schema_structure, schemaRegClient, {"use.deprecated.format": False})
            return protobuff_serilizer
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"{e}") from e 
    
    
    async def produce_serilize_protobuf_messgae_to_kafka(self,*,producer:AIOKafkaProducer , topic:str , protobuf_serializer , data ):
        ...
        try:
            
            serilized_payload=protobuf_serializer(data , SerializationContext( topic , MessageField.VALUE))
            await  producer.send_and_wait(topic=topic , key=str(uuid.uuid4()).encode('utf-8') ,value=serilized_payload )
        
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"{e}") from e 
   
    async def post_Event(self,*,user_id:int , username:str,event_Type:str="New_User" , producer:AIOKafkaProducer ,topic:str ):
        ...
        try:
            ...
            schemaClientReg=self.get_Schema_Registry_client()
            protobuff_Serilizer=self.get_protobuff_Serilizer(schema_structure=newuser_pb2.NewUser, schemaRegClient=schemaClientReg)
            sendData=newuser_pb2.NewUser(event_type=event_Type ,  user_id=user_id, username=username)
            
            await self.produce_serilize_protobuf_messgae_to_kafka(producer=producer , topic=topic , protobuf_serializer=protobuff_Serilizer , data=sendData)
            
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"{e}") from e    
     
    
    
peroducer=PRODUCER_CRUD()    