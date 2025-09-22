(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/app_main_candidates_page_tsx_7b1c6c._.js", {

"[project]/app/main/candidates/page.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, k: __turbopack_refresh__, m: module, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>JobList)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/.pnpm/next@15.1.3_react-dom@19.0.0_react@19.0.0__react@19.0.0/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/.pnpm/next@15.1.3_react-dom@19.0.0_react@19.0.0__react@19.0.0/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$js$2d$cookie$40$3$2e$0$2e$5$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/.pnpm/js-cookie@3.0.5/node_modules/js-cookie/dist/js.cookie.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/.pnpm/next@15.1.3_react-dom@19.0.0_react@19.0.0__react@19.0.0/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
;
var _s = __turbopack_refresh__.signature();
"use client";
;
;
;
;
function JobList() {
    _s();
    const [jobPosts, setJobPosts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "JobList.useEffect": ()=>{
            const fetchJobPosts = {
                "JobList.useEffect.fetchJobPosts": async ()=>{
                    // Simulate an API request with hardcoded data
                    const token = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$js$2d$cookie$40$3$2e$0$2e$5$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("token");
                    const response = await fetch("http://localhost:8007/api/v1/jobposting/getappliersogjobs", {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`
                        }
                    }); // Replace with real API endpoint
                    if (!response.ok) {
                        const result = await response.json();
                        console.log(result.detail);
                    } else {
                        const data = await response.json();
                        setJobPosts(data);
                    }
                }
            }["JobList.useEffect.fetchJobPosts"];
            fetchJobPosts();
        }
    }["JobList.useEffect"], []);
    if (jobPosts.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: "Loading..."
        }, void 0, false, {
            fileName: "[project]/app/main/candidates/page.tsx",
            lineNumber: 70,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-lg space-y-8",
        children: jobPosts.map((job)=>{
            const { title, description, location, salary_range, posted_at, application_deadline, skills_required, haveAppliers, employment_type } = job;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-6 border-b pb-6 flex justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-3xl font-bold",
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/app/main/candidates/page.tsx",
                                lineNumber: 92,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-600",
                                children: [
                                    "Posted on: ",
                                    new Date(posted_at).toLocaleDateString()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/main/candidates/page.tsx",
                                lineNumber: 99,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-gray-600",
                                children: [
                                    "Application Deadline:",
                                    " ",
                                    new Date(application_deadline).toLocaleDateString()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/main/candidates/page.tsx",
                                lineNumber: 102,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/main/candidates/page.tsx",
                        lineNumber: 91,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: `/main/candidates/${job.id}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$1$2e$3_react$2d$dom$40$19$2e$0$2e$0_react$40$19$2e$0$2e$0_$5f$react$40$19$2e$0$2e$0$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            className: "hover:bg-blue-300 bg-blue-500",
                            children: "View Candidates"
                        }, void 0, false, {
                            fileName: "[project]/app/main/candidates/page.tsx",
                            lineNumber: 108,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/main/candidates/page.tsx",
                        lineNumber: 107,
                        columnNumber: 13
                    }, this)
                ]
            }, job.id, true, {
                fileName: "[project]/app/main/candidates/page.tsx",
                lineNumber: 90,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/app/main/candidates/page.tsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
} // import { useEffect, useState } from 'react';
 // import { Button } from '@/components/ui/button';
 // import Image from 'next/image';
 // import Cookies from 'js-cookie';
 // // Define Types
 // interface Applicant {
 //   id: number;
 //   teacher_id: number;
 //   teacher_username: string;
 //   text: string;
 //   expereriance: string;
 //   image_url: string;
 //   resume_url: string;
 //   job_id: number;
 //   status: string;
 //   applied_at: string;
 // }
 // interface JobPost {
 //   id: number;
 //   title: string;
 //   description: string;
 //   location: string;
 //   salary_range: string;
 //   quiz_date: string;
 //   timezone: string;
 //   username: string;
 //   posted_at: string;
 //   employment_type: string;
 //   application_deadline: string;
 //   quiz_duration: number;
 //   skills_required: string[];
 //   is_active: boolean;
 //   haveAppliers: Applicant[];
 // }
 // export default function JobDetails() {
 //   const [jobData, setJobData] = useState<JobPost | null>(null);
 //   useEffect(() => {
 //     const fetchJobData = async () => {
 //       // Simulate an API request with hardcoded data
 //       const token =Cookies.get('token')
 //       const response = await fetch('http://localhost:8007/api/v1/jobposting/getappliersogjobs',{
 //         method: 'GET',
 //         headers: {
 //           'Content-Type': 'application/json',
 //           'Authorization': `Bearer ${token}`
 //         }
 //       }); // Replace with real API endpoint
 //       if (!response.ok){
 //         const result= await response.json() as {detail:string}
 //         console.log(result.detail)
 //       }
 //       else{
 //       const data: JobPost = await response.json();
 //       setJobData(data);
 //     }
 // };
 //     fetchJobData();
 //   }, []);
 //   if (!jobData) {
 //     return <div>Loading...</div>;
 //   }
 //   const {
 //     title,
 //     description,
 //     location,
 //     salary_range,
 //     posted_at,
 //     application_deadline,
 //     skills_required,
 //     haveAppliers,
 //     employment_type,
 //   } = jobData;
 //   return (
 //     <div className="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-lg space-y-8">
 //       {/* Job Details */}
 //       <div className="space-y-4">
 //         <h1 className="text-3xl font-bold">{title}</h1>
 //         <p className="text-gray-600">{description}</p>
 //         <p className="text-gray-600">Location: {location}</p>
 //         <p className="text-gray-600">Salary: {salary_range}</p>
 //         <p className="text-gray-600">Employment Type: {employment_type}</p>
 //         <p className="text-gray-600">Posted on: {new Date(posted_at).toLocaleDateString()}</p>
 //         <p className="text-gray-600">Application Deadline: {new Date(application_deadline).toLocaleDateString()}</p>
 //       </div>
 //       {/* Skills Required */}
 //       <div>
 //         <h2 className="text-2xl font-semibold">Skills Required</h2>
 //         <ul className="list-disc pl-5">
 //           {skills_required.map((skill, idx) => (
 //             <li key={idx} className="text-gray-600">{skill}</li>
 //           ))}
 //         </ul>
 //       </div>
 //       {/* Applicants */}
 //       <div>
 //         <h2 className="text-2xl font-semibold">Applicants</h2>
 //         <div className="space-y-4">
 //           {haveAppliers.length === 0 ? (
 //             <p className="text-gray-600">No applicants yet.</p>
 //           ) : (
 //             haveAppliers.map((applicant) => (
 //               <div key={applicant.id} className="flex items-center space-x-4 p-4 border rounded-lg shadow-sm">
 //                 <Image
 //                   src={applicant.image_url}
 //                   alt={applicant.teacher_username}
 //                   width={60}
 //                   height={60}
 //                   className="rounded-full"
 //                 />
 //                 <div>
 //                   <h3 className="text-xl font-semibold">{applicant.teacher_username}</h3>
 //                   <p className="text-gray-600">Experience: {applicant.expereriance}</p>
 //                   <p className="text-gray-600">Status: <span className={`font-bold ${applicant.status === 'Applied' ? 'text-blue-500' : 'text-green-500'}`}>{applicant.status}</span></p>
 //                   <p className="text-gray-600">{applicant.text}</p>
 //                   {applicant.resume_url && (
 //                     <a
 //                       href={applicant.resume_url}
 //                       target="_blank"
 //                       rel="noopener noreferrer"
 //                       className="text-blue-500 underline"
 //                     >
 //                       View Resume
 //                     </a>
 //                   )}
 //                 </div>
 //                 <Button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
 //                   Contact Applicant
 //                 </Button>
 //               </div>
 //             ))
 //           )}
 //         </div>
 //       </div>
 //     </div>
 //   );
 // }
_s(JobList, "b/Z5PlqAA8YBA46OD0fJXGMghVQ=");
_c = JobList;
var _c;
__turbopack_refresh__.register(_c, "JobList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_refresh__.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/app/main/candidates/page.tsx [app-rsc] (ecmascript, Next.js server component, client modules)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),
}]);

//# sourceMappingURL=app_main_candidates_page_tsx_7b1c6c._.js.map