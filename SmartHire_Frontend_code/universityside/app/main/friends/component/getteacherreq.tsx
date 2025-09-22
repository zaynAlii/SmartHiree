import Cookies from "js-cookie"

export const getTeacherData=async ()=>{

    try{
        
       const response= await fetch(`http://localhost:8004/api/v1/profile/limited/all`)
       if (!response.ok){
        const error = await response.json() as {detail:string};
        throw new Error(`something went wrong ${error.detail}`)
       }
       else{
           const data=await response.json()
           console.log("data is",data)
           return data
       }
    }
    catch(error){
     console.log((error as { message: string }).message)
     return (error as { message: string }).message
    }
}