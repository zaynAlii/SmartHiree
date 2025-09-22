export  const  getAlljobsData= async()=>{

    // const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/get/jobs`,{cache:"no-store"});
    // if(!res.ok){
    //     throw new Error("Failed to fetch data");
    // }
    // return res.json();

    const urlIs=`http://localhost:8007/api/v1/jobposting/getallactivejobs`

    try{
        const response = await fetch(urlIs, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const errorIs= await response.json() as {detail:string};
            throw new Error(`Failed to fetch data The Error is ${errorIs}`  );
        }
        else{
            const data = await response.json();            
            console.log(data);
            return data;

        }

    }
    catch(error){
        console.log((error as {message:string}).message);
        return (error as {message:string}).message;
    }


}