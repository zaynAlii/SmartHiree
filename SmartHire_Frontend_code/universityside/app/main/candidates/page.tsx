"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Cookies from "js-cookie";
import Link from "next/link";

// Define Types
interface Applicant {
  id: number;
  teacher_id: number;
  teacher_username: string;
  text: string;
  expereriance: string;
  image_url: string;
  resume_url: string;
  job_id: number;
  status: string;
  applied_at: string;
}

interface JobPost {
  id: number;
  title: string;
  description: string;
  location: string;
  salary_range: string;
  quiz_date: string;
  timezone: string;
  username: string;
  posted_at: string;
  employment_type: string;
  application_deadline: string;
  quiz_duration: number;
  skills_required: string[];
  is_active: boolean;
  haveAppliers: Applicant[];
}

export default function JobList() {
  const [jobPosts, setJobPosts] = useState<JobPost[]>([]);

  useEffect(() => {
    const fetchJobPosts = async () => {
      // Simulate an API request with hardcoded data
      const token = Cookies.get("token");
      const response = await fetch(
        "http://localhost:8007/api/v1/jobposting/getappliersogjobs",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      ); // Replace with real API endpoint
      if (!response.ok) {
        const result = (await response.json()) as { detail: string };
        console.log(result.detail);
      } else {
        const data: JobPost[] = await response.json();
        setJobPosts(data);
      }
    };

    fetchJobPosts();
  }, []);

  if (jobPosts.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-lg space-y-8">
      {/* Job Posts List */}
      {jobPosts.map((job) => {
        const {
          title,
          description,
          location,
          salary_range,
          posted_at,
          application_deadline,
          skills_required,
          haveAppliers,
          employment_type,
        } = job;

        return (
          <div key={job.id} className="space-y-6 border-b pb-6 flex justify-between">
            <div className="">
              <h1 className="text-3xl font-bold">{title}</h1>
              {/* <p className="text-gray-600">{description}</p>
              <p className="text-gray-600">Location: {location}</p>
              <p className="text-gray-600">Salary: {salary_range}</p>
              <p className="text-gray-600">
                Employment Type: {employment_type}
              </p> */}
              <p className="text-gray-600">
                Posted on: {new Date(posted_at).toLocaleDateString()}
              </p>
              <p className="text-gray-600">
                Application Deadline:{" "}
                {new Date(application_deadline).toLocaleDateString()}
              </p>
            </div>
            <Link href={`/main/candidates/${job.id}`}>
            <Button className="hover:bg-blue-300 bg-blue-500">
                View Candidates
            </Button>
            </Link>

            {/* Skills Required */}
            {/* <div>
              <h2 className="text-2xl font-semibold">Skills Required</h2>
              <ul className="list-disc pl-5">
                {skills_required.map((skill, idx) => (
                  <li key={idx} className="text-gray-600">
                    {skill}
                  </li>
                ))}
              </ul>
            </div> */}

            {/* Applicants */}
            {/* <div>
              <h2 className="text-2xl font-semibold">Applicants</h2>
              <div className="space-y-4">
                {haveAppliers.length === 0 ? (
                  <p className="text-gray-600">No applicants yet.</p>
                ) : (
                  haveAppliers.map((applicant) => (
                    <div
                      key={applicant.id}
                      className="flex items-center space-x-4 p-4 border rounded-lg shadow-sm"
                    >
                      <Image
                        src={"/idk.png"}
                        // src={applicant.image_url}
                        alt={applicant.teacher_username}
                        width={60}
                        height={60}
                        className="rounded-full"
                      />
                      <div>
                        <h3 className="text-xl font-semibold">
                          {applicant.teacher_username}
                        </h3>
                        <p className="text-gray-600">
                          Experience: {applicant.expereriance}
                        </p>
                        <p className="text-gray-600">
                          Status:{" "}
                          <span
                            className={`font-bold ${
                              applicant.status === "Applied"
                                ? "text-blue-500"
                                : "text-green-500"
                            }`}
                          >
                            {applicant.status}
                          </span>
                        </p>
                        <p className="text-gray-600">{applicant.text}</p>
                        {applicant.resume_url && (
                          <a
                            href={applicant.resume_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 underline"
                          >
                            View Resume
                          </a>
                        )}
                      </div>
                      <Button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
                        Contact Applicant
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div> */}
          </div>
        );
      })}
    </div>
  );
}

// import { useEffect, useState } from 'react';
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
