
export const getUniversitysData = async ()=>{
    const urlIs=`http://localhost:8006/api/v1/profile/limited/users`
 
    try{
       const response = await fetch(urlIs, {
          method: "GET",
          headers: {
             'Cache-Control': 'no-store',
            "Content-Type": "application/json",
          },
        });
        if (!response.ok) {
         const errorIs=await response.json() as {detail:string}
         throw new Error(`Failed to fetch posts , Try Again Sir , The Error is ${errorIs.detail} `);
        }
        else{
           const result=await response.json() as {id:string,logo_url:string,username:string}[]
           console.log("university is ",result)
           return result
        }
    }
    catch(error){
       console.log((error as { message: string }).message)
       return (error as { message: string }).message
    }
 
 }