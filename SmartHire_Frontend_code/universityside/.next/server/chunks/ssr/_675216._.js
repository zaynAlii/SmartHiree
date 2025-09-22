module.exports = {

"[project]/app/main/candidates/[job_id]/component/showcandidates.tsx [app-rsc] (ecmascript)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
// "use client";
// import { str } from "@/app/store/slices/slice";
// import { Button } from "@/components/ui/button";
// import React, { useState, useEffect } from "react";
// interface Candidate {
//   id: number;
//   teacher_username: string;
//   status: string;
//   applied_at: string;
//   experience: string;
// }
// const ShowCandidates = ({ jobId }: { jobId: string }) => {
//   const [candidates, setCandidates] = useState<Candidate[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);
//   const [viewresult, setresult]=useState<string |  any>()
//   useEffect(() => {
//     const fetchJob = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch(
//           `http://localhost:8007/api/v1/jobposting/getapplierfor_jobs/${jobId}`,
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//             },
//           }
//         );
//         if (!response.ok) {
//           throw new Error("Failed to fetch candidates");
//         }
//         const data = await response.json();
//         // console.log(data);
//         setCandidates(data); // Assuming `data` is an array of candidates
//       } catch (err: any) {
//         setError(err.message || "Something went wrong");
//       } finally {
//         setLoading(false);
//       }
//     //   const fetchJob = async () => {
//     //     const response = await fetch(
//     //       `http://localhost:8008/api/v1/${jobId}`,
//     //       {
//     //         method: "GET",
//     //         headers: {
//     //           "Content-Type": "application/json",
//     //         },
//     //       }
//     //     );
//     //     const data = await response.json();
//     //     setCandidates(data);
//     //   };
//     };
//     if (jobId) fetchJob();
//   }, [jobId]);
//   console.log("JOB ID ",jobId)
//   const getGrades = async(jobId: string, teacher_username: string) => {
//     // console.log(jobId, teacher_username);
//     try{
//         try{
//        const response_1=await fetch(`http://localhost:8002/api/v1/user/getIdByusername/${teacher_username}`)
//         if (response_1.status === 404){
//             const result= await response_1.json()  as {detail:str}
//             console.log(result.detail)
//         }
//         if (!response_1.ok)
//             {
//             const result= await response_1.json()  as {detail:str}
//             throw new Error(result.detail)
//         }
//         else{
//             const id= await response_1.json()
//             // console.log("gradeIs ", result)
//             const response=await fetch(`http://localhost:8008/api/v1/quiz/showinggrades/${jobId}/${id}`)
//             if (response.status === 404){
//                 const result= await response.json()  as {detail:str}
//                 console.log(result.detail)
//             }
//             if (!response.ok)
//                 {
//                 const result= await response.json()  as {detail:str}
//                 throw new Error(result.detail)
//             }
//             else{
//                 const result= await response.json()  
//                 console.log("gradeIs ", result)
//             }
//         }}
//         catch(error){
//             console.log((error as {message:string}).message)
//         }
//     }
//     catch(err)
//     {
//         console.log((err as {message:str}).message)
//     }
//   };
//   if (loading) {
//     return <div>Loading candidates...</div>;
//   }
//   if (error) {
//     return <div className="text-red-500">Error: {error}</div>;
//   }
//   return (
//     <div className="p-6 space-y-4">
//       <h2 className="text-xl font-bold">Candidates </h2>
//       {candidates.length === 0 ? (
//         <p>No candidates have applied for this job.</p>
//       ) : (
//         <div className="space-y-4">
//           {candidates.map((candidate) => (
//             <div
//               key={candidate.id}
//               className="border p-4 rounded-lg shadow-md hover:shadow-lg transition"
//             >
//               <h2 className="text-xl font-semibold">{candidate.teacher_username}</h2>
//               <p>
//                 <span className="font-bold">Status:</span> {candidate.status}
//               </p>
//               <p>
//                 <span className="font-bold">Applied At:</span>{" "}
//                 {new Date(candidate.applied_at).toLocaleDateString()}
//               </p>
//               <p>
//                 <span className="font-bold">Experience:</span>{" "}
//                 {candidate.experience || "N/A"}
//               </p>
//                 <Button  onClick={()=>getGrades(jobId , candidate.teacher_username)}> View Results </Button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };
// export default ShowCandidates;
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
}}),
"[project]/app/main/candidates/[job_id]/page.tsx [app-rsc] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
// "use client"
__turbopack_esm__({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/.pnpm/next@15.1.3_react-dom@19.0.0_react@19.0.0__react@19.0.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
// import React , {useState , useEffect} from 'react'
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$main$2f$candidates$2f5b$job_id$5d2f$component$2f$showcandidates$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/main/candidates/[job_id]/component/showcandidates.tsx [app-rsc] (ecmascript)");
;
;
const page = async ({ params })=>{
    const Job_id = (await params).job_id;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$main$2f$candidates$2f5b$job_id$5d2f$component$2f$showcandidates$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        jobId: Job_id
    }, void 0, false, {
        fileName: "[project]/app/main/candidates/[job_id]/page.tsx",
        lineNumber: 13,
        columnNumber: 9
    }, this);
};
const __TURBOPACK__default__export__ = page;
}}),
"[project]/app/main/candidates/[job_id]/page.tsx [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
__turbopack_export_namespace__(__turbopack_import__("[project]/app/main/candidates/[job_id]/page.tsx [app-rsc] (ecmascript)"));
}}),
"[project]/.next-internal/server/app/main/candidates/[job_id]/page/actions.js [app-rsc] (ecmascript)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),

};

//# sourceMappingURL=_675216._.js.map