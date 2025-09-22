"use client"
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { DateTime } from "luxon";
import { getAlljobsData } from "./components/getalljobs";

// Import Dialog components from ShadCN UI
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogOverlay,
} from "@/components/ui/dialog"; // Adjust the path based on your project structure
import Link from "next/link";

export type Job = {
  title: string;
  description: string;
  location: string;
  skills_required: string[];
  experience_needed: string;
  employment_type: string;
  salary_range: string;
  application_deadline: string;
  quiz_date: string;
  quiz_duration: 0;
  id: number;
  posted_at: string;
  username: string;
  university_id: number;
  timezone: string;
};

export type jobwithDatetimeTypes = {
  title: string;
  description: string;
  location: string;
  skills_required: string[];
  experience_needed: string;
  employment_type: string;
  salary_range: string;
  application_deadline: DateTime;
  quiz_date: DateTime;
  quiz_duration: 0;
  posted_at: DateTime;
  username: string;
  university_id: number;
  id: number;
};

const convertToLocalTime = (isoString: string): string => {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const dateTime = DateTime.fromISO(isoString, { zone: "utc" });
  const localDateTime = dateTime.setZone(timezone);
  return localDateTime.toLocaleString(DateTime.DATETIME_MED);
};

const RightSideJobs = () => {
  const [filter, setFilter] = useState("All");
  const [jobData, setJobData] = useState<jobwithDatetimeTypes[]>([]);
  const [selectedJob, setSelectedJob] = useState<jobwithDatetimeTypes | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getAlljobsData();
        if (typeof result === "string") {
          console.log(`Error: ${result}`);
        } else {
          result.forEach((app: Job) => {
            app.application_deadline = convertToLocalTime(app.application_deadline);
            app.posted_at = convertToLocalTime(app.posted_at);
            app.quiz_date = convertToLocalTime(app.quiz_date);
          });
          setJobData(result);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Open the dialog with job details
  const openJobDetails = (job: jobwithDatetimeTypes) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Search and Filter Section */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6 bg-white p-4 shadow rounded-lg">
        <div className="flex-1">
          <Input
            placeholder="Search or type"
            className="w-full border-gray-300 focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === "Followed" ? "default" : "outline"}
            className={`${filter === "Followed" ? "bg-blue-600 text-white" : "border-gray-300 text-gray-700"}`}
            onClick={() => setFilter("Followed")}
          >
            Followed
          </Button>
          <Button
            variant={filter === "All" ? "default" : "outline"}
            className={`${filter === "All" ? "bg-blue-600 text-white" : "border-gray-300 text-gray-700"}`}
            onClick={() => setFilter("All")}
          >
            All
          </Button>
        </div>
      </div>

      {/* Job List */}
      <div className="space-y-4 overflow-y-auto h-[70vh] pr-2">
        {jobData.length > 0 &&
          jobData.map((job) => (
            <Card key={job.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-white shadow-md rounded-lg">
              <CardContent className="flex-1">
                <CardTitle className="text-lg font-semibold text-gray-800">{job.username}</CardTitle>
                <p className="  text-gray-800">Job Tittle : {job.title}</p>
                {/* <p className="  text-gray-800">Job Tittle : {job.id}</p> */}
                <p className="text-sm text-gray-600 mb-2">
                  {job.description}{" "}
                  <a
                    href="#"
                    className="text-blue-500 font-medium hover:underline"
                    onClick={(e) => {
                      e.preventDefault();
                      openJobDetails(job); // Open job details when "Read more" is clicked
                    }}
                  >
                    Read more
                  </a>
                </p>
              </CardContent>
              {/* <div>
                <Button variant="default" className="bg-red-500 text-white hover:bg-red-600">
                  Apply
                </Button>
              </div> */}
            </Card>
          ))}
      </div>

      {/* Job Details Modal (Dialog) */}
      <Dialog open={isModalOpen} onOpenChange={() => setIsModalOpen(false)}>
  {/* <DialogOverlay className="fixed inset-0 bg-gray-500 opacity-50 z-50" /> */}
  <DialogContent className="">
    <div className="bg-white p-6 rounded-lg max-w-lg w-full">
      {selectedJob && (
        <>
          <DialogHeader>

            <DialogTitle className="text-2xl font-semibold">{selectedJob.username}</DialogTitle>
          </DialogHeader>
            <DialogTitle className="text-2xl font-semibold">{selectedJob.title}</DialogTitle>
          <div className="mt-4">
            <p className="text-sm"><span className="font-semibold">Description :</span> {selectedJob.description}</p>
            <p className="text-sm mt-2"> <span className="font-semibold">Location: </span>{selectedJob.location}</p>
            <p className="text-sm mt-2"><span className="font-semibold">Experience Needed:</span>  {selectedJob.experience_needed}</p>
            <p className="text-sm mt-2"><span className="font-semibold"> Salary Range:</span>  {selectedJob.salary_range}</p>
            {/* <span className="font-semibold"></span> */}
            {selectedJob.skills_required.length > 0 && selectedJob.skills_required.map((skill, index) => (
              <span key={index} className="text-sm mt-2">{skill}</span>
            ))}
            <p className="text-sm mt-2"><span className="font-semibold"> Application Deadline:</span> {`${selectedJob.application_deadline}`}</p>
            <p className="text-sm mt-2"><span className="font-semibold"> Quiz Date: </span>{`${selectedJob.quiz_date}`}</p>
          </div>
          <DialogFooter className="flex justify-end gap-4 mt-4">
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              className="bg-gray-300 text-gray-800 hover:bg-gray-400"
            >
              Close
            </Button>
            <Link href={`/main/jobs/${selectedJob.id}`}>
            <Button variant="default" className="bg-red-500 text-white hover:bg-red-600">
              Apply Now
            </Button>
            </Link>
          </DialogFooter>
        </>
      )}
    </div>
  </DialogContent>
</Dialog>

    </div>
  );
};

export default RightSideJobs;
      // <Dialog open={isModalOpen} onOpenChange={() => setIsModalOpen(false)}>
      //   {/* <DialogOverlay className="fixed inset-0 bg-gray-500 opacity-50" /> */}
      //   <DialogContent className="fixed inset-0 flex items-center justify-center p-4">
      //     <div className="bg-white p-6 rounded-lg max-w-lg w-full">
      //       {selectedJob && (
      //         <>
      //           <DialogHeader>
      //             <DialogTitle className="text-2xl font-semibold">{selectedJob.title}</DialogTitle>
      //           </DialogHeader>
      //           <div className="mt-4">
      //             <p className="text-lg">{selectedJob.description}</p>
      //             <p className="text-sm mt-2">Location: {selectedJob.location}</p>
      //             <p className="text-sm mt-2">Experience Needed: {selectedJob.experience_needed}</p>
      //             <p className="text-sm mt-2">Salary Range: {selectedJob.salary_range}</p>
      //             <p className="text-sm mt-2">Application Deadline: {`${selectedJob.application_deadline}`}</p>
      //             <p className="text-sm mt-2">Quiz Date: {`${selectedJob.quiz_date}`}</p>
      //           </div>
      //           <DialogFooter className="flex justify-end gap-4 mt-4">
      //             <Button
      //               variant="outline"
      //               onClick={() => setIsModalOpen(false)}
      //               className="bg-gray-300 text-gray-800 hover:bg-gray-400"
      //             >
      //               Close
      //             </Button>
      //             <Button variant="default" className="bg-red-500 text-white hover:bg-red-600">
      //               Apply Now
      //             </Button>
      //           </DialogFooter>
      //         </>
      //       )}
      //     </div>
      //   </DialogContent>
      // </Dialog>














// "use client";

// import React, { useEffect, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardTitle } from "@/components/ui/card";
// import { int, str } from "@/app/store/slices/slice";
// import { DateTime } from "luxon";
// import { getAlljobsData } from "./components/getalljobs";

// export type Job = {
//   title: str;
//   description: str;
//   location: str;
//   skills_required: str[];
//   experience_needed: str;
//   employment_type: str;
//   salary_range: str;
//   application_deadline: str;
//   quiz_date: str;
//   quiz_duration: 0;
//   id: number;
//   posted_at: string;
//   username: string;
//   university_id: int;
//   timezone: str;
// };

// export type jobwithDatetimeTypes = {
//   title: str;
//   description: str;
//   location: str;
//   skills_required: str[];
//   experience_needed: str;
//   employment_type: str;
//   salary_range: str;
//   application_deadline: DateTime;
//   quiz_date: DateTime;
//   quiz_duration: 0;
//   posted_at: DateTime;
//   username: str;
//   university_id: int;
//   id: int;
// };

// const convertToLocalTime = (isoString: string): string => {
//   const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
//   const dateTime = DateTime.fromISO(isoString, { zone: "utc" });
//   const localDateTime = dateTime.setZone(timezone);
//   return localDateTime.toLocaleString(DateTime.DATETIME_MED);
// };

// const RightSideJobs = () => {
//   // Sample job data (replace with actual API data)
//   const [filter, setFilter] = useState("All"); // State for active filter
//   const [jobData, setJobData] = useState<jobwithDatetimeTypes[]>([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
//         // const token = Cookies.get("token");
//         const result = await getAlljobsData();
//         if (typeof result === "string") {
//           console.log(
//             `sir there is an error while fetching the Jobs ${result}`
//           );
//         } else {

//           result.forEach((app: Job) => {
//             app.application_deadline = convertToLocalTime(
//               app.application_deadline
//             );
//             app.posted_at = convertToLocalTime(app.posted_at);
//             app.quiz_date = convertToLocalTime(app.quiz_date);
//           });

//           setJobData(result);
//         }
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchData();
//   }, []);

//   // const jobs = [
//   //   {
//   //     id: 1,
//   //     title: "UCP Job Post",
//   //     description: "Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document or a typeface.",
//   //   },
//   //   {
//   //     id: 2,
//   //     title: "UOL Job Post",
//   //     description: "Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document or a typeface.",
//   //   },
//   //   {
//   //     id: 3,
//   //     title: "LUMS Job Post",
//   //     description: "Lorem ipsum is a placeholder text commonly used to demonstrate the visual form of a document or a typeface.",
//   //   },
//   // ];

//   // Filtered job data
//   // const filteredJobs = filter === "Followed" ? jobs.slice(0, 2) : jobs;

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       {/* Search and Filter Section */}
//       <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6 bg-white p-4 shadow rounded-lg">
//         {/* Search Input */}
//         <div className="flex-1">
//           <Input
//             placeholder="Search or type"
//             className="w-full border-gray-300 focus:ring-2 focus:ring-blue-600"
//           />
//         </div>

//         {/* Filter Buttons */}
//         <div className="flex gap-2">
//           <Button
//             variant={filter === "Followed" ? "default" : "outline"}
//             className={`${
//               filter === "Followed"
//                 ? "bg-blue-600 text-white"
//                 : "border-gray-300 text-gray-700"
//             }`}
//             onClick={() => setFilter("Followed")}
//           >
//             Followed
//           </Button>
//           <Button
//             variant={filter === "All" ? "default" : "outline"}
//             className={`${
//               filter === "All"
//                 ? "bg-blue-600 text-white"
//                 : "border-gray-300 text-gray-700"
//             }`}
//             onClick={() => setFilter("All")}
//           >
//             All
//           </Button>
//         </div>
//       </div>

//       {/* Job List */}
//       <div className="space-y-4 overflow-y-auto h-[70vh] pr-2">
//         {jobData.length >0 &&   jobData.map((job) => (
//           <Card
//             key={job.id}
//             className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-white shadow-md rounded-lg"
//           >
//             {/* Job Details */}
//             <CardContent className="flex-1">
//               <CardTitle className="text-lg font-semibold text-gray-800">
//                 {job.title}
//               </CardTitle>
//               <p className="text-sm text-gray-600 mb-2">
//                 {job.description}{" "}
//                 <a
//                   href="#"
//                   className="text-blue-500 font-medium hover:underline"
//                 >
//                   Read more
//                 </a>
//               </p>
//             </CardContent>

//             {/* Apply Button */}
//             <div>
//               <Button
//                 variant="default"
//                 className="bg-red-500 text-white hover:bg-red-600"
//               >
//                 Apply
//               </Button>
//             </div>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default RightSideJobs;
