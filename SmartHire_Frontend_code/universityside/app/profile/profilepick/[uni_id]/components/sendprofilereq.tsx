import { int } from "@/app/store/slices/slice"

export const sendREqPICK=async (uni_id:int  , file:File)=>{
    
    const formData = new FormData();
    formData.append('image_file', file);
    
    try{
         const URLis= `http://localhost:8006/api/v1/profile/pick/me/${uni_id}`
         const respose=await fetch(URLis,{
            method: 'POST',
            body: formData
         })
         if (!respose.ok){
            const eror= await respose.json() as {detail:string}
            throw new Error(`HTTP error! Status: ${respose.status} ||  Error IS ${eror}`)
         }
         else{
            const data= await respose.json()
            return data
         }
         
        }
    catch(error){
        console.log((error as {message:string}).message)
        return  (error as {message:string}).message
    }
}