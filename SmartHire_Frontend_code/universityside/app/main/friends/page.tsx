"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { getTeachersData } from "./component/getTeacherData";
// import {getUniversitysData} from "./component/getuniData"
import { str } from "@/app/store/slices/slice";
import { getTeacherData } from "./component/getteacherreq";
import { getUniversitysData } from "./component/getuniversityreq";
import { formatDateToCustomString } from "./component/getlocaltimeobj";
import Link from "next/link";
// import { followTouser } from "./component/followtorew";

// const teacherData = Array.from({ length: 20 }, (_, i) => ({
//   id: i + 1,
//   name: `Teacher ${i + 1}`,
//   subject: `Subject ${i + 1}`,
//   avatar: "https://via.placeholder.com/50",
// }));

// const universityData = Array.from({ length: 15 }, (_, i) => ({
//   id: i + 1,
//   name: `University ${i + 1}`,
//   location: `Location ${i + 1}`,
//   avatar: "https://via.placeholder.com/50",
// }));

type userdata_type={ id: string; profile_picture_url: string; username: string  , type:str}

type universitydata_type={id:string, profile_picture_url:string, username:string , type:str}
const DynamicSearchTabs = () => {
  const [teacherArray, setTeacherData] = useState<userdata_type[]>([]);
  const [universityArray, setUniversityData] = useState<universitydata_type[]>([]);

  const [activeTab, setActiveTab] = useState("teacher");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const getTeachers = async () => {
      const resultIs:{ id: string; profile_picture_url: string; username: string }[]| str = await getTeacherData();
      if (typeof resultIs === "string") {
        console.log("sorry sir there is an error plz try again ", resultIs);
      } else {
        setTeacherData(resultIs.map((item)=>({...item,type:"teacher"})));
      }
    };
    getTeachers();

    const getUniversityData = async () => {
         const resultIs: {id:string,logo_url:string,username:string}[] |str = await getUniversitysData();
         console.log("result uni is  is",resultIs)
         if (typeof resultIs === "string") {
           console.log("sorry sir there is an error plz try again ", resultIs);
         } else {
           if (Array.isArray(resultIs)){
               const updatedresultIs=resultIs.map((item=>{
                const {logo_url,...rest}=item
                return {
                  ...rest,
                  profile_picture_url:logo_url
                }
              }))
               setUniversityData(updatedresultIs.map((item)=>({...item,type:"university"})));

           } 
          //  resultIs.map((data)=>data["profile_picture_url"]=data.logo_url)
         }
    //   setUniversityData(data);
    };
    // getTeacherData();
    getUniversityData();
  }, []);

  const handleFollowUser=async ( username:str)=>{
     
    const timeZoneInfoIs=Intl.DateTimeFormat().resolvedOptions().timeZone;
    const datetime=formatDateToCustomString(new Date())

    // const result =await  followTouser(username,datetime,timeZoneInfoIs)
    
    // if (typeof result === "string") {
    //   console.log("sorry sir there is an error plz try again ", result);
    // } else {
    //   console.log("followed successfully ", result);
    // }


      
      
  }

  
    // console.log("datetime is",datetime)
  const dataToDisplay =
    activeTab === "teacher" ? teacherArray : universityArray;
  // console.log("data to display is", dataToDisplay)
  // console.log(`http://localhost:8006/${dataToDisplay[0].profile_picture_url}`)
  return (
    <div className="flex flex-col items-center p-6 bg-gray-100 min-h-screen hide-scrollbar">
      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-6">
        <Button
          variant={activeTab === "teacher" ? "default" : "ghost"}
          className={`px-6 py-2 rounded-lg text-lg font-semibold ${
            activeTab === "teacher" ? "bg-blue-600 text-white" : "text-gray-600"
          }`}
          onClick={() => setActiveTab("teacher")}
        >
          Search Teacher
        </Button>
        <Button
          variant={activeTab === "university" ? "default" : "ghost"}
          className={`px-6 py-2 rounded-lg text-lg font-semibold ${
            activeTab === "university"
              ? "bg-blue-600 text-white"
              : "text-gray-600"
          }`}
          onClick={() => setActiveTab("university")}
        >
          Search University
        </Button>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-4 mb-6 bg-white shadow-md p-4 rounded-lg w-full max-w-3xl">
        <Input
          className="flex-1 border-none focus:ring-0"
          placeholder={`Search ${
            activeTab === "teacher" ? "Teacher" : "University"
          }...`}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Button className="bg-blue-600 text-white px-6 py-2">Search</Button>
      </div>

      {/* Scrollable List */}
      <div className="overflow-y-auto h-[400px] w-full max-w-3xl hide-scrollbar">
        {dataToDisplay
          .filter((user) =>
            user.username.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .map((user) => (
            <Card
              key={user.id}
              className="bg-white shadow-lg rounded-lg p-4 flex items-center justify-between mb-4"
            >
              {/* Left Section - Avatar and Details */}
              <div className="flex items-center gap-4">
                {user.type==="teacher" ?<img
                  src={`http://localhost:8004/${user.profile_picture_url}`}
                  alt={`${user.username} Avatar`}
                  className="w-12 h-12 rounded-full border border-gray-300"
                />
               : <img
                  src={`http://localhost:8006/${user.profile_picture_url}`}
                  alt={`${user.username} Avatar`}
                  className="w-12 h-12 rounded-full border border-gray-300"
                />}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {user.username}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {/* {"subject" in item ? item.subject : item.location} */}
                  </p>
                </div>
              </div>

              {/* Right Section - Buttons */}
              <div className="flex gap-2">
                <Link href={`/main/showprofile/${user.username}`}>
                <Button className="bg-green-500 text-white px-4 py-2 rounded-lg">
                  View Profile
                </Button>
                </Link>
              </div>
            </Card>
          ))}
      </div>
    </div>
  );
};

export default DynamicSearchTabs;

                // <Button onClick={()=>{ handleFollowUser(user.username) }} className="bg-purple-500 text-white px-4 py-2 rounded-lg">
                // {/* <Button  className="bg-purple-500 text-white px-4 py-2 rounded-lg"> */}
                //   Follow
                // </Button>
// export default function SearchTeacherPage() {
//   return (
//     <div className="h-screen flex flex-col text-gray-900 bg-white">
//       {/* Header Section */}
//       <div className="flex justify-between items-center p-4 bg-gray-300 border-b border-gray-700 shadow-md">
//         {/* Search Bar */}
//         <input
//           type="text"
//           placeholder="Search..."
//           className="flex-1 p-2 mr-4 bg-gray-100 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
//         />
//         {/* Search Button */}
//         <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 ease-in-out">
//           Search Teacher
//         </button>
//       </div>

//       {/* User List Section */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-4 hide-scrollbar">
//         {/* Example Users */}
//         {[...Array(10).keys()].map((index) => (
//           <div
//             key={index}
//             className="p-4 bg-gray-100 shadow-md rounded-lg flex items-center justify-between hover:bg-gray-400 transition duration-300 ease-in-out"
//           >
//             <div className="flex items-center space-x-4">
//               <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
//                 {index + 1}
//               </div>
//               <div>
//                 <h3 className="text-lg font-semibold">Teacher {index + 1}</h3>
//                 <p className="text-gray-400">Subject {index + 1}</p>
//               </div>
//             </div>
//             <div className="flex space-x-2">
//               <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-300 ease-in-out">
//                 View Profile
//               </button>
//               <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-300 ease-in-out">
//                 Follow
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }






// "use client"
// import React , {useEffect , useState} from 'react'
// import { getTeacherData } from './component/getteacherreq'

// const page = () => {


//     useEffect(()=>{
//        const fetchteacher=async () => {
//               const teacheruser = await getTeacherData()

//        }
//        fetchteacher()
//     },[])


//   return (
//     <div>
//         Page
//     </div>
//   )
// }

// export default page