"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
// import { DateTime } from "luxon";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import Cookies from "js-cookie";
import { postjobDataCreate_type_2 } from "./ButtonCreate";
import { DateTime } from "luxon";
import { int, str } from "@/app/store/slices/slice";
import { cn } from "@/lib/utils";
import Link from "next/link";

export type additioninkeys_typeIs = postjobDataCreate_type_2 & {
  id: number;
  posted_at: string;
  username: string;
  university_id: int;
  timezone: str;
};

export type datatypechage_typeis = {
  title: str;
  description: str;
  location: str;
  skills_required: str[];
  experience_needed: str;
  employment_type: str;
  salary_range: str;
  application_deadline: DateTime;
  quiz_date: DateTime;
  quiz_duration: 0;
  posted_at: DateTime;
  username: str;
  university_id: int;
  id: int;
};

const convertToLocalTime = (isoString: string): string => {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const dateTime = DateTime.fromISO(isoString, { zone: "utc" });
  console.log("dtime", dateTime);
  const localDateTime = dateTime.setZone(timezone);
  console.log("lcaldatime", localDateTime);
  return localDateTime.toLocaleString(DateTime.DATETIME_MED);
};

const JobsPage = () => {
  const [jobData, setJobData] = useState<datatypechage_typeis[]>([]);
  const [selectedJob, setSelectedJob] = useState<datatypechage_typeis | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const token = Cookies.get("token");
        const response = await fetch(
          `http://localhost:8007/api/v1/jobposting/get_all_post?timezone=${timezone}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
        const data = await response.json();
        data.forEach((app: additioninkeys_typeIs) => {
          app.application_deadline = convertToLocalTime(
            app.application_deadline
          );
          app.posted_at = convertToLocalTime(app.posted_at);
          app.quiz_date = convertToLocalTime(app.quiz_date);
        });
        setJobData(data);
      } catch (error) {
        console.log("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const openModal = (job: datatypechage_typeis) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedJob(null);
    setIsModalOpen(false);
  };
  const isBeforeQuizDate = (quizDate: str) => {
    const currentDate = DateTime.now(); // Get the current date and time
    const quizDateTime = DateTime.fromISO(quizDate); // Parse quiz_date
    // if (currentDate < quizDate){
    //   console.log("currentDate",currentDate)
    //   console.log("quizDate",typeof quizDate)
    //   console.log("currentDate < quizDate", currentDate < quizDate)
    // }
    // else {
    //   console.log("currentDate", currentDate)
    //   console.log("quizDate", typeof quizDate)
    //   console.log("currentDate < quizDate", currentDate < quizDate)
    // }
    console.log("currentDate", currentDate);
    console.log("quizDateTime", quizDateTime);
    console.log("currentDate < quizDateTime", currentDate < quizDateTime);
    return currentDate < quizDateTime; // Return true if currentDate is before quizDate
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Search and Post Job */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6 bg-white p-4 shadow rounded-lg">
        <div className="flex-1">
          <Input
            placeholder="Search or type"
            className="w-full border-gray-300 focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <Button className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700">
          Search a Job
        </Button>
      </div>

      {/* Job List */}
      <div className="space-y-4 overflow-y-auto h-[70vh] pr-2">
        {jobData.length > 0 &&
          jobData.map((job) => (
            <div   className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-white shadow-md rounded-lg cursor-pointer hover:shadow-lg" key={job.id}>
              <Card
                // key={job.id}
                onClick={() => openModal(job)}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-white shadow-md rounded-lg cursor-pointer hover:shadow-lg"
              >
                <CardContent className="flex-1">
                  <CardTitle className="text-lg font-semibold text-gray-800">
                    {job.title}
                    <span className="ml-4 text-sm text-gray-500">{`${job.posted_at}`}</span>
                  </CardTitle>
                  <p className="text-sm text-gray-600 mb-2">
                    {job.description}{" "}
                    <a
                      href="#"
                      className="text-blue-500 font-medium hover:underline"
                    >
                      Read more
                    </a>
                  </p>
                </CardContent>
                {/* {isBeforeQuizDate(job.quiz_date) && */}
                <div className="flex flex-col sm:flex-row items-center sm:items-end gap-2 sm:gap-4"></div>
                {/* } */}
              </Card>
              <div className=" gap-2">
                <Link href={`/main/quiz/${job.id}`}>
                  <Button
                    variant="default"
                    className={cn(" bg-blue-500 text-white hover:bg-blue-600")}
                  >
                    Open 
                  </Button>
                </Link>
               
              </div>
            </div>
          ))}
      </div>

      {/* Modal for Job Details */}
      <Dialog open={isModalOpen} onOpenChange={closeModal}>
        <DialogContent>
          {selectedJob && (
            <div>
              <DialogHeader>
                <DialogTitle>{selectedJob.title}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p>
                  <strong>Description:</strong> {selectedJob.description}
                </p>
                <p>
                  <strong>Location:</strong> {selectedJob.location}
                </p>
                <p>
                  <strong>Skills Required:</strong>{" "}
                  {selectedJob.skills_required.join(", ")}
                </p>
                <p>
                  <strong>Experience Needed:</strong>{" "}
                  {selectedJob.experience_needed}
                </p>
                <p>
                  <strong>Employment Type:</strong>{" "}
                  {selectedJob.employment_type}
                </p>
                <p>
                  <strong>Salary Range:</strong> {selectedJob.salary_range}
                </p>
                <p>
                  <strong>Application Deadline:</strong>{" "}
                  {`${selectedJob.application_deadline}`}
                </p>
                <p>
                  <strong>Quiz Date:</strong> {`${selectedJob.quiz_date}`}
                </p>
                <p>
                  <strong>Quiz Duration:</strong> {selectedJob.quiz_duration}
                </p>
              </div>
              <DialogFooter>
                <Button
                  className="bg-red-500 text-white hover:bg-red-600"
                  onClick={closeModal}
                >
                  Close
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default JobsPage;

// import React, { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent, CardTitle } from "@/components/ui/card";
// import Cookies from "js-cookie";
// import { postjobDataCreate_type_2 } from "./ButtonCreate";
// import { DateTime } from "luxon";
// import { int, str } from "@/app/store/slices/slice";

// export type additioninkeys_typeIs = postjobDataCreate_type_2 & {
//   id: number;
//   posted_at: string;
//   username: string;
//   university_id: int;
//   timezone: str;
// };

// export type datatypechage_typeis = {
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

// const convertToLocalTime = (isoString: string,): string => {
//   // Parse the ISO string and convert it to DateTime object in the given timezone
//   const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
//   const dateTime = DateTime.fromISO(isoString, { zone: "utc" });

//   // Convert the DateTime object to the specified timezone
//   const localDateTime = dateTime.setZone(timezone);

//   // Return formatted date string, you can adjust the format as needed
//   return localDateTime.toLocaleString(DateTime.DATETIME_MED);
// };
// const JobsPage = () => {
//   const [jobData, setJobData] = useState<datatypechage_typeis[]>([]);
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
//         const token = Cookies.get("token");
//         const response = await fetch(
//           `http://localhost:8007/api/v1/jobposting/get_all_post?timezone=${timezone}`,
//           {
//             method: "GET",
//             headers: {
//               Authorization: `Bearer ${token}`,
//               "Content-Type": "application/json",
//             },
//           }
//         );
//         const data = await response.json();
//         data.forEach((app:additioninkeys_typeIs) => {
//           // Convert and print the local times for application_deadline, posted_at, and quiz_date

//              app.application_deadline=convertToLocalTime(app.application_deadline,)

//              app.posted_at=convertToLocalTime(app.posted_at)

//             app.quiz_date=convertToLocalTime(
//               app.quiz_date,
//             )
//           ;
//         });

//         console.log(data);

//         setJobData(data);
//       } catch (error) {
//         console.error("Error fetching data:", error);
//       }
//     };

//     fetchData();
//   }, []);

//   console.log(jobData)

//   // Function to convert ISO string to local time based on the given timezone

//   // Process each application in the array

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       {/* Search and Post Job */}
//       <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6 bg-white p-4 shadow rounded-lg">
//         {/* Search Input */}
//         <div className="flex-1">
//           <Input
//             placeholder="Search or type"
//             className="w-full border-gray-300 focus:ring-2 focus:ring-blue-600"
//           />
//         </div>
//         {/* Post Job Button */}
//         <Button className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700">
//           Search a Job
//         </Button>
//       </div>

//       {/* Job List */}
//       <div className="space-y-4 overflow-y-auto h-[70vh] pr-2">
//         {jobData.map((job) => (
//           <Card
//             key={job.id}
//             className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-white shadow-md rounded-lg"
//           >
//             {/* Job Details */}
//             <CardContent className="flex-1">
//               <CardTitle className="text-lg font-semibold text-gray-800">
//                 {job.title}
//               <span className=" ml-4 text-sm text-gray-500">{`${job.posted_at}`}</span>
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

//             {/* Date and Actions */}
//             <div className="flex flex-col sm:flex-row items-center sm:items-end gap-2 sm:gap-4">
//               <div className="flex gap-2">
//                 <Button
//                   variant="default"
//                   className="bg-blue-500 text-white hover:bg-blue-600"
//                 >
//                   Edit
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="border-gray-300 text-gray-700 hover:bg-gray-100"
//                 >
//                   Delete
//                 </Button>
//               </div>
//             </div>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default JobsPage;

// import React, { useState, useEffect } from "react";
// import { fetchPostsid } from "./fetchPost";
// import Cookies from "js-cookie";
// import { useAppDispatch } from "@/app/store/hooks";
// import { useAppSelector } from "@/app/store/hooks";
// import { setFeed } from "@/app/store/slices/slice";
// import { PostData } from "./fetchpostData";
// import { postData_Type } from "./fetchpostData";
// import { setPostData } from "../../../store/slices/slice";
// import Image from "next/image";
// const PostCreati = () => {
//   const [postids, setpostIds] = useState<number[]>([]);
//   const [postDatastate, setPostDatastate] = useState<postData_Type[]>([]);
//   const dispatch = useAppDispatch();
//   const userObj = useAppSelector((state) => state.userData_Obj);
//   console.log(userObj)
//   useEffect(() => {
//     async function fetchData() {
//       const token: string = Cookies.get("token")!;
//       const idsAre:number[] = await fetchPostsid(token);
//       setpostIds(idsAre);
//       // console.log(`idesAre ${idsAre}`);
//       dispatch(setFeed({ feed: postids }));
//       if (idsAre && idsAre.length > 0) {
//         console.log(idsAre)
//         const postDataIs = await PostData(idsAre);
//         setPostDatastate(postDataIs);
//         dispatch(setPostData({ postDataArray: postDataIs }));
//       }
//     }
//     console.log("hello in useeffect")
//     fetchData();
//   }, [])
//   // console.log(userObj.post_data)
//   if (postids.length > 0) {
//     // console.log("postDatata",postDatastate)
//     // console.log("postids" ,postDatastate[0]?.pathIs);
//     // console.log("postids" ,typeof(postDatastate[0]?.pathIs));

//     // console.log(`postids ${typeof(postDatastate[0].pathIs)}`);
//     return (
//       <>
//         <div className="h-[500px] overflow-y-scroll space-y-4 hide-scrollbar">
//           {postDatastate.map((post) => (
//             <div key={post.id} className="bg-white p-4 rounded shadow-sm">
//               {/* User Info */}
//               <div className="flex items-center mb-3">
//                 <Image
//                   src={post.pathIs}
//                   alt={post.username}
//                   className="w-10 h-10 rounded-full mr-3"
//                   width={500}
//                   height={500}
//                 />
//                 <div>
//                   <p className="font-semibold">{post.username}</p>
//                   <p className="text-sm text-gray-500">
//                     {"teacher"} • {post.created_at}
//                   </p>
//                 </div>
//               </div>
//               {/* Post Content */}
//               <p className="text-gray-700 mb-3">
//                 {"hello world i am busy right now heheheh"}
//               </p>
//               {post.pathIs && (
//                 <Image
//                   src={post.pathIs}
//                   alt="Post"
//                   className="w-full h-48 object-cover rounded mb-3"
//                   width={500}
//                   height={500}
//                 />
//               )}
//               {/* Actions */}
//               <div className="flex justify-between text-gray-500 text-sm">
//                 <button className="hover:text-blue-500">
//                   Like {post.likecount}
//                 </button>
//                 <button className="hover:text-blue-500">
//                   Comment {post.comment_count}
//                 </button>
//                 <button className="hover:text-blue-500">Share</button>
//               </div>
//             </div>
//           ))}
//         </div>
//         ;
//       </>
//     );
//   }

//  else{ return (
//     // <div>hello</div>
//     // app/usersPost/images/bskr/f7ff0dd0-e4d6-4c4c-9b34-0c9b9da035bd.png
//     <div className="space-y-4">
//     {[1, 2, 3,4,5].map((_, index) => (
//       <div
//         key={index}
//         className="bg-white p-4 rounded shadow animate-pulse"
//       >
//         <div className="h-6 bg-gray-300 rounded w-1/3 mb-4"></div>
//         <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
//         <div className="h-4 bg-gray-300 rounded w-5/6 mb-2"></div>
//         <div className="h-4 bg-gray-300 rounded w-4/6 mb-2"></div>
//         <div className="h-4 bg-gray-300 rounded w-3/6 mb-2"></div>
//       </div>
//     ))}
//   </div>
//   );
// };
// }

// export default PostCreati;
