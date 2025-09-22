import { str } from "@/app/store/slices/slice";
import Cookies from "js-cookie";
export const getTeachersData=async ()=>{
   const urlIs=`http://localhost:8004/api/v1/profile/limited/users`

   try{
      const token = Cookies.get("token")
      const response = await fetch(urlIs, {
         method: "GET",
         headers: {
            "Authorization": `Bearer ${token}`,
            'Cache-Control': 'no-store',
           "Content-Type": "application/json",
         },
       });
       if (!response.ok) {
        const errorIs=await response.json() as {detail:string}
        throw new Error(`Failed to fetch posts , Try Again Sir , The Error is ${errorIs.detail} `);
       }
       else{
          const result=await response.json() as {id:string,profile_picture_url:string,username:string}[]
          console.log(result)
          return result
       }
   }
   catch(error){
      console.log((error as { message: string }).message)
      return (error as { message: string }).message
   }

}

export const getTeacherDataByName=async (usernameIs:str)=>{
   const urlIs=`http://localhost:8004/api/v1/profile/user/${usernameIs}`

   try{
      const response = await fetch(urlIs, {
         method: "GET",
         headers: {
           "Content-Type": "application/json",
         },
       });
       if (!response.ok) {
        const errorIs=await response.json() as {detail:string}
        throw new Error(`Failed to fetch posts , Try Again Sir , The Error is ${errorIs.detail} `);
       }
       else{
          const result=await response.json() as {id:string,profile_picture_url:string,username:string}[]
          console.log(result)
          return result
       }
   }
   catch(error){
      console.log((error as { message: string }).message)
      return (error as { message: string }).message
   }

}