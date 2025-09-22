"use client";

import { int, str } from "@/app/store/slices/slice";
import { Button } from "@/components/ui/button";
import React, { useState, useEffect } from "react";

interface Candidate {
  id: number;
  teacher_username: string;
  status: string;
  applied_at: string;
  experience: string;
}

const ShowCandidates = ({ jobId }: { jobId: string }) => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [viewresult, setresult]=useState<{id:int
    percentage:str
    quiz_id:int
    teacher_id:int} | str>("")
  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `http://localhost:8007/api/v1/jobposting/getapplierfor_jobs/${jobId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        if (!response.ok) {
          throw new Error("Failed to fetch candidates");
        }
        const data = await response.json();
        // console.log(data);
        setCandidates(data); // Assuming `data` is an array of candidates
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    //   const fetchJob = async () => {
    //     const response = await fetch(
    //       `http://localhost:8008/api/v1/${jobId}`,
    //       {
    //         method: "GET",
    //         headers: {
    //           "Content-Type": "application/json",
    //         },
    //       }
    //     );
    //     const data = await response.json();
    //     setCandidates(data);
    //   };
    };

    if (jobId) fetchJob();
  }, [jobId]);

  console.log("JOB ID ",jobId)

  const getGrades = async(jobId: string, teacher_username: string) => {
    // console.log(jobId, teacher_username);
    


    try{
       
        try{
       const response_1=await fetch(`http://localhost:8002/api/v1/user/getIdByusername/${teacher_username}`)
        if (response_1.status === 404){
            const result= await response_1.json()  as {detail:str}
            console.log(result.detail)
        }
        if (!response_1.ok)
            {
            const result= await response_1.json()  as {detail:str}
            throw new Error(result.detail)
        }
        else{
            const id= await response_1.json()
            // console.log("gradeIs ", result)
            const response=await fetch(`http://localhost:8008/api/v1/quiz/showinggrades/${jobId}/${id}`)
            if (response.status === 404){
                const result= await response.json()  as {detail:str}
                console.log(result.detail)
                
            }
            if (!response.ok)
                {
                const result= await response.json()  as {detail:str}
                setresult("Quiz has not taken yet!")
                throw new Error(result.detail)
            }
            else{
                
                const result= await response.json()  
                console.log(typeof result)
                console.log("gradeIs ", result)
                setresult(result)

            }
        }}
        catch(error){
            console.log((error as {message:string}).message)
        }
    }
    catch(err)
    {
        console.log((err as {message:str}).message)
    }
  };

  if (loading) {
    return <div>Loading candidates...</div>;
  }

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-bold">Candidates </h2>
      {candidates.length === 0 ? (
        <p>No candidates have applied for this job.</p>
      ) : (
        <div className="space-y-4">
          {candidates.map((candidate) => (
            <div
              key={candidate.id}
              className="border p-4 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold">{candidate.teacher_username}</h2>
              <p>
                <span className="font-bold">Status:</span> {candidate.status}
              </p>
              <p>
                <span className="font-bold">Applied At:</span>{" "}
                {new Date(candidate.applied_at).toLocaleDateString()}
              </p>
              <p>
                <span className="font-bold">Experience:</span>{" "}
                {candidate.experience || "N/A"}
              </p>

                
                <div className="flex gap-4">
                <Button  onClick={()=>getGrades(jobId , candidate.teacher_username)}> {"View Results  -" }</Button> 
                {
                typeof viewresult !== "string" ? <span className="font-semibold">{viewresult?.percentage} % </span> : viewresult }
                </div>
                 
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShowCandidates;




// "use client";

// import React, { useState, useEffect } from "react";

// const Showcandidates = ({jobId}:{jobId:string}) => {
//   useEffect(() => {
//     // console.log(Job_id)
//     const fetchJob = async () => {
//       const response = await fetch(
//         `http://localhost:8007/api/v1/jobposting/getapplierfor_jobs/${jobId}`,
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );
//       const data = await response.json();
//       console.log(data);
//     };
//     fetchJob()
//   }, []);

//   return <div>showcandidates</div>;
// };

// export default Showcandidates;
