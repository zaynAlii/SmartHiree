"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Cookies from "js-cookie";
import { FiEdit2, FiCheck, FiX } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import { str } from "@/app/store/slices/slice";

interface Skill {
  id: number;
  name: string;
}

interface Certification {
  id: number;
  certi_path_images: string;
  certi_type: string;
}

interface Education {
  degree: string;
  university: string;
  graduation_year: number;
}

interface Teacher {
  location: string;
  date_of_birth: string;
  created_at: string;
  username: string;
  institutes_followed_count: number;
  applied_tests_count: number;
  profile_picture_url: string;
  bio: string;
  email: string;
  years_of_experience: number;
  subjects_of_interest: string;
  id: number;
  updated_at: string;
  followers_count: number;
}

interface ProfileData {
  teacherIs: Teacher;
  skills: Skill[];
  certifications: Certification[];
  educations: Education;
}

const followTouser = async (
  username: string,
  datetime: string,
  timeZoneInfo: string
) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 1000);
  });
};

export default function Profile() {
  const [data, setData] = useState<ProfileData | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [editText, setEditText] = useState<string>("");
  const [isEditing, setIsEditing] = useState(false);
  const [isEditingbio, setIsEditingbio] = useState(false);
  const handleSave = async (field:str,value:str) => {
    // setData((pre)=>{...pre , });
    setIsEditing(false);
    setIsEditingbio(false);
    console.log(field ,value);
    const obj={
      [field]:value
    }
    console.log(obj)

    const  response = await fetch(`http://localhost:8004/api/v1/profile/updateData`,{
      method:"PATCH",
      headers:{
        "Content-Type":"application/json",
        "Authorization":`Bearer ${Cookies.get("token")}`
      },
      body:JSON.stringify(obj)
    })
    if (!response.ok)
    {
      const error = await response.json()  as {detail:string}
      console.log(error)
    }
    else
    {
      console.log("Updated")
    }
  };

  // Cancel editing
  // const handleCancel = (text) => {
  //   setEditText(text); // Restore previous text
  //   setIsEditing(false);
  // };
  useEffect(() => {
    const fetchData = async () => {
      const token = Cookies.get("token");
      const res = await fetch("http://localhost:8004/api/v1/profile/allis", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const jsonData: ProfileData = await res.json();
      setData(jsonData);
    };

    fetchData();
  }, []);

  const handleFollowUser = async (username: string) => {
    const timeZoneInfo = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const datetime = new Date().toISOString();

    const result = await followTouser(username, datetime, timeZoneInfo);

    if (result.success) {
      setData({
        ...data!,
        teacherIs: {
          ...data!.teacherIs,
          followers_count: data!.teacherIs.followers_count + 1,
        },
      });
      setIsFollowing(true);
    }
  };

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center text-gray-600">Loading...</div>
      </div>
    );
  }

  const { teacherIs, skills, certifications, educations } = data;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 relative">
                <Image
                  src={`http://localhost:8004/${teacherIs.profile_picture_url}`}
                  alt="Profile Picture"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 rounded-full" />
              </div>
            </div>

            <div className="flex-1 space-y-2">
              <h1 className="text-3xl font-bold text-gray-900">
                {teacherIs.username}
              </h1>
              {isEditing ? (
                    <div className="flex items-center gap-2">
                    <Input
                    type="text"
                    value={teacherIs.location}
                    name="location"
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setData((pre) => ({ ...pre!, teacherIs: { ...pre!.teacherIs, location: e.target.value } }))}
                    className="w-40"
                    />
                    <Button variant="outline" size="icon" onClick={() => handleSave("location",teacherIs.location)}>
                    <FiCheck className="text-green-500" />
                    </Button>
                    {/* <Button variant="outline" size="icon" onClick={handleCancel}>
                    <FiX className="text-red-500" />
                    </Button> */}
                  </div>
              ):
              <div className="flex items-center gap-2">
                <p className="text-gray-800">{teacherIs.location}</p>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {setIsEditing(true) }}
                >
                  <FiEdit2 className="text-gray-500" />
                </Button>
              </div>}
              {/* <p className="text-lg text-gray-600">{teacherIs.location}</p> */}
              {isEditingbio ? 
                  <div className="flex items-center gap-2 border border-red-600">
                  <textarea
                  // type="text"
                  value={teacherIs.bio}
                  name="bio"
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setData((pre) => ({ ...pre!, teacherIs: { ...pre!.teacherIs, bio: e.target.value } }))}
                  cols={40}
                  className="h-40"
                  />
                  <Button variant="outline" size="icon" onClick={() => handleSave("bio",teacherIs.bio)}>
                  <FiCheck className="text-green-500" />
                  </Button>
                  {/* <Button variant="outline" size="icon" onClick={handleCancel}>
                  <FiX className="text-red-500" />
                  </Button> */}
                </div>     
                  :
                  <div className="flex items-center gap-2">
                  <p className="text-gray-800">{teacherIs.bio}</p>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {setIsEditingbio(true) }}
                  >
                    <FiEdit2 className="text-gray-500" />
                  </Button>
                </div>
            }
              
            </div>

            <div className="flex flex-col gap-4 w-full md:w-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-100/50 p-4 rounded-xl">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {teacherIs.followers_count}
                  </h3>
                  <p className="text-gray-600">Followers</p>
                </div>
                <div className="bg-gray-100/50 p-4 rounded-xl">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {teacherIs.institutes_followed_count}
                  </h3>
                  <p className="text-gray-600">Following</p>
                </div>
              </div>
              <button
                onClick={() => handleFollowUser(teacherIs.username)}
                className={`px-6 py-2 rounded-xl font-medium transition-all ${
                  isFollowing
                    ? "bg-green-500/20 text-green-600 hover:bg-green-500/30"
                    : "bg-blue-500/20 text-blue-600 hover:bg-blue-500/30"
                }`}
              >
                {isFollowing ? "Following" : "Follow"}
              </button>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white rounded-2xl p-8 shadow-xl relative">
          <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-600 hover:bg-gray-100"
            >
              Edit
            </Button>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Skills</h2>
          <div className="flex flex-wrap gap-4">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 font-medium shadow-sm"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-2xl p-8 shadow-xl relative">
          <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-600 hover:bg-gray-100"
            >
              Edit
            </Button>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div key={cert.id} className="relative group">
                <div className="relative rounded-xl overflow-hidden aspect-video">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <Image
                    src={`http://localhost:8004/${cert.certi_path_images}`}
                    alt="Certification"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-medium text-sm">{cert.certi_type}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="bg-white rounded-2xl p-8 shadow-xl relative">
          <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-600 hover:bg-gray-100"
            >
              Edit
            </Button>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Education</h2>
          <div className="space-y-4">
            <div className="bg-gray-100/50 p-6 rounded-xl">
              <span className="font-semibold">
                Graduation in -{" "}
                <span className="text-md font-medium text-gray-900">
                  {educations.degree}
                </span>
              </span>
              <br />
              <span className="text-gray-700 font-semibold">
                Graduated from -{" "}
                <span className="text-md font-medium text-gray-900">
                  {educations.university}
                </span>
              </span>
              <p className="text-sm text-gray-600 mt-1">
                Graduated Year : {educations.graduation_year}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// "use client";

// import { useEffect, useState } from "react";
// import { Button } from "@/components/ui/button";
// import Image from "next/image";
// import Cookies from "js-cookie";

// interface Skill {
//   id: number;
//   name: string;
// }

// interface Certification {
//   id: number;
//   certi_path_images: string;
//   certi_type: string;
// }

// interface Education {
//   degree: string;
//   university: string;
//   graduation_year: number;
// }

// interface Teacher {
//   location: string;
//   date_of_birth: string;
//   created_at: string;
//   username: string;
//   institutes_followed_count: number;
//   applied_tests_count: number;
//   profile_picture_url: string;
//   bio: string;
//   email: string;
//   years_of_experience: number;
//   subjects_of_interest: string;
//   id: number;
//   updated_at: string;
//   followers_count: number;
// }

// interface ProfileData {
//   teacherIs: Teacher;
//   skills: Skill[];
//   certifications: Certification[];
//   educations: Education;
// }

// const followTouser = async (username: string, datetime: string, timeZoneInfo: string) => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve({ success: true }), 1000);
//   });
// };

// export default function Profile() {
//   const [data, setData] = useState<ProfileData | null>(null);
//   const [isFollowing, setIsFollowing] = useState(false);

//   useEffect(() => {
//     const fetchData = async () => {
//       const token = Cookies.get("token");
//       const res = await fetch("http://localhost:8004/api/v1/profile/allis", {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const jsonData: ProfileData = await res.json();
//       setData(jsonData);
//     };

//     fetchData();
//   }, []);

//   const handleFollowUser = async (username: string) => {
//     const timeZoneInfo = Intl.DateTimeFormat().resolvedOptions().timeZone;
//     const datetime = new Date().toISOString();

//     const result = await followTouser(username, datetime, timeZoneInfo);

//     if (result.success) {
//       setData({
//         ...data,
//         teacherIs: {
//           ...data.teacherIs,
//           followers_count: data.teacherIs.followers_count + 1,
//         },
//       });
//       setIsFollowing(true);
//     }
//   };

//   if (!data) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center text-gray-600">Loading...</div>
//       </div>
//     );
//   }

//   const { teacherIs, skills, certifications, educations } = data;

//   return (
//     <div className="min-h-screen bg-gray-50 p-8">
//       <div className="max-w-5xl mx-auto space-y-8">
//         {/* Profile Header */}
//         <div className="bg-white rounded-2xl p-8 shadow-xl">
//           <div className="flex flex-col md:flex-row items-center gap-8">
//             <div className="relative">
//               <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 relative">
//                 <Image
//                   src={`http://localhost:8004/${teacherIs.profile_picture_url}`}
//                   alt="Profile Picture"
//                   width={128}
//                   height={128}
//                   className="w-full h-full object-cover"
//                 />
//                 <div className="absolute inset-0 bg-black bg-opacity-30 rounded-full" />
//               </div>
//             </div>
//             <div className="flex-1">
//               <h1 className="text-3xl font-bold text-gray-900">{teacherIs.username}</h1>
//               <p className="text-lg text-gray-600 mt-1">{teacherIs.location}</p>
//               <p className="text-gray-700 mt-2">{teacherIs.bio}</p>
//             </div>
//             <div className="flex gap-4">
//               <button
//                 onClick={() => handleFollowUser(teacherIs.username)}
//                 className={`px-6 py-2 rounded-xl font-medium transition-all ${
//                   isFollowing
//                     ? "bg-green-500/20 text-green-600 hover:bg-green-500/30"
//                     : "bg-blue-500/20 text-blue-600 hover:bg-blue-500/30"
//                 }`}
//               >
//                 {isFollowing ? "Following" : "Follow"}
//               </button>
//             </div>
//           </div>
//           <div className="grid grid-cols-2 gap-4 mt-6">
//             <div className="bg-gray-100/50 p-4 rounded-xl">
//               <h3 className="text-2xl font-bold text-gray-900">{teacherIs.followers_count}</h3>
//               <p className="text-gray-600">Followers</p>
//             </div>
//             <div className="bg-gray-100/50 p-4 rounded-xl">
//               <h3 className="text-2xl font-bold text-gray-900">{teacherIs.institutes_followed_count}</h3>
//               <p className="text-gray-600">Following</p>
//             </div>
//           </div>
//         </div>

//         {/* Skills */}
//         <div className="bg-white rounded-2xl p-8 shadow-xl">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Skills</h2>
//           <div className="flex flex-wrap gap-4">
//             {skills.map((skill) => (
//               <span
//                 key={skill.id}
//                 className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 font-medium shadow-sm"
//               >
//                 {skill.name}
//               </span>
//             ))}
//           </div>
//         </div>

//         {/* Certifications */}
//         <div className="bg-white rounded-2xl p-8 shadow-xl">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Certifications</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {certifications.map((cert) => (
//               <div key={cert.id} className="relative group">
//                 <div className="relative rounded-xl overflow-hidden aspect-video">
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
//                   <Image
//                     src={`http://localhost:8004/${cert.certi_path_images}`}
//                     alt="Certification"
//                     width={400}
//                     height={300}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
//                   <h3 className="font-medium text-sm">{cert.certi_type}</h3>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Education */}
//         <div className="bg-white rounded-2xl p-8 shadow-xl">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Education</h2>
//           <div className="space-y-4">
//             <div className="bg-gray-100/50 p-6 rounded-xl">
//               <h3 className="text-lg font-medium text-gray-900">{educations.degree}</h3>
//               <p className="text-gray-700">{educations.university}</p>
//               <p className="text-sm text-gray-600 mt-1">
//                 Graduated: {educations.graduation_year}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Action Button */}
//         <div className="flex justify-end">
//           <Button className="px-6 py-2 rounded-xl bg-gray-100/50 text-gray-900 hover:bg-gray-100/70 font-medium transition-all">
//             Edit Profile
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import { Button } from "@/components/ui/button";
// import Image from "next/image";
// import Cookies from "js-cookie";

// // Define types for the API response data
// interface Skill {
//   id: number;
//   name: string;
// }

// interface Certification {
//   id: number;
//   certi_path_images: string;
//   certi_type: string;
// }

// interface Education {
//   degree: string;
//   university: string;
//   graduation_year: number;
// }

// interface Teacher {
//   location: string;
//   date_of_birth: string;
//   created_at: string;
//   username: string;
//   institutes_followed_count: number;
//   applied_tests_count: number;

//   profile_picture_url: string;
//   bio: string;
//   email: string;
//   years_of_experience: number;
//   subjects_of_interest: string;
//   id: number;
//   updated_at: string;
//   followers_count: number;
// }

// interface ProfileData {
//   teacherIs: Teacher;
//   skills: Skill[];
//   certifications: Certification[];
//   educations: Education;
// }

// // Utility function to format date (placeholder; replace with your actual implementation)
// const formatDateToCustomString = (date: Date) => {
//   return date.toISOString();
// };

// // Placeholder function for follow logic
// const followTouser = async (username: string, datetime: string, timeZoneInfo: string) => {
//   // Simulate API call
//   return new Promise((resolve) => {
//     setTimeout(() => resolve({ success: true }), 1000);
//   });
// };

// export default function Profile() {
//   const [data, setData] = useState<ProfileData | null>(null);
//   const [isFollowing, setIsFollowing] = useState(false); // State for follow button

//   // Fetch data from API
//   useEffect(() => {
//     const fetchData = async () => {
//       const token = Cookies.get("token");
//       const res = await fetch("http://localhost:8004/api/v1/profile/allis", {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const jsonData: ProfileData = await res.json();
//       setData(jsonData);
//     };

//     fetchData();
//   }, []);

//   const handleFollowUser = async (username: string) => {
//     const timeZoneInfo = Intl.DateTimeFormat().resolvedOptions().timeZone;
//     const datetime = formatDateToCustomString(new Date());

//     const result = await followTouser(username, datetime, timeZoneInfo);

//     if (typeof result === "string") {
//       console.error("Error following user:", result);
//     } else {
//       console.log("Followed successfully:", result);

//       // Update followers count locally
//       if (data) {
//         setData({
//           ...data,
//           teacherIs: {
//             ...data.teacherIs,
//             followers_count: data.teacherIs.followers_count + 1,
//           },
//         });
//         setIsFollowing(true); // Update follow state
//       }
//     }
//   };

//   if (!data) {
//     return <div className="text-center py-10">Loading...</div>;
//   }

//   const { teacherIs, skills, certifications, educations } = data;

//   return (
//     <div className="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-lg space-y-10">
//       {/* Profile Header */}
//       <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-8 border-b pb-6">
//         <Image
//           src={`http://localhost:8004/${teacherIs.profile_picture_url}`}
//           alt="Profile Picture"
//           width={150}
//           height={150}
//           className="rounded-full shadow-md"
//         />
//         <div className="flex-1">
//           <h1 className="text-4xl font-bold text-gray-800">{teacherIs.username}</h1>
//           <p className="text-lg text-gray-500">{teacherIs.location}</p>
//           <p className="text-md text-gray-600 mt-2">{teacherIs.bio}</p>
//         </div>
//         <div className="flex space-x-6 mt-4 md:mt-0">
//           <div className="text-center">
//             <h3 className="text-2xl font-semibold text-gray-800">{teacherIs.followers_count}</h3>
//             <p className="text-gray-500">Followers</p>
//           </div>
//           <div className="text-center">
//             <h3 className="text-2xl font-semibold text-gray-800">{teacherIs.institutes_followed_count}</h3>
//             <p className="text-gray-500">Following</p>
//           </div>
//         </div>
//         <div className="mt-4 md:mt-0">
//           {/* Follow Button */}
//           {/* <Button
//             className={`px-6 py-2 rounded-lg shadow-md ${
//               isFollowing ? "bg-green-500 text-white hover:bg-green-600" : "bg-blue-500 text-white hover:bg-blue-600"
//             }`}
//             onClick={() => handleFollowUser(teacherIs.username)}
//           >
//             {isFollowing ? "Following" : "Follow"}
//           </Button> */}
//         </div>
//       </div>

//       {/* Skills */}
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800">Skills</h2>
//         <div className="flex flex-wrap gap-3 mt-3">
//           {skills.map((skill) => (
//             <span
//               key={skill.id}
//               className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium shadow-sm"
//             >
//               {skill.name}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* Certifications */}
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800">Certifications</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
//           {certifications.map((cert) => (
//             <div key={cert.id} className="border rounded-lg overflow-hidden shadow-md">
//               <a href={cert.certi_path_images} target="_blank" rel="noopener noreferrer">
//                 <Image
//                   src={`http://localhost:8004/${cert.certi_path_images}`}
//                   alt="Certification"
//                   width={400}
//                   height={250}
//                   className="w-full object-cover"
//                 />
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Education */}
//       <div>
//         <h2 className="text-2xl font-semibold text-gray-800">Education</h2>
//         <div className="mt-4 text-gray-700">
//           <p>
//             <strong>Degree:</strong> {educations.degree}
//           </p>
//           <p>
//             <strong>University:</strong> {educations.university}
//           </p>
//           <p>
//             <strong>Graduation Year:</strong> {educations.graduation_year}
//           </p>
//         </div>
//       </div>

//       {/* Action Button */}
//       <div className="flex justify-end">
//         <Button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 shadow-lg">
//           Edit Profile
//         </Button>
//       </div>
//     </div>
//   );
// }

// "use client"

// import { useEffect, useState } from 'react';
// import { Button } from '@/components/ui/button';
// import Image from 'next/image';
// import Cookies from 'js-cookie';

// // Define types for the API response data
// interface Skill {
//   id: number;
//   name: string;
// }

// interface Certification {
//   id: number;
//   certi_path_images: string;
//   certi_type: string;
// }

// interface Education {
//   degree: string;
//   university: string;
//   graduation_year: number;
// }

// interface Teacher {
//   location: string;
//   date_of_birth: string;
//   created_at: string;
//   username: string;
//   institutes_followed_count: number;
//   applied_tests_count: number;

//   profile_picture_url: string;
//   bio: string;
//   email: string;
//   years_of_experience: number;
//   subjects_of_interest: string;
//   id: number;
//   updated_at: string;
//   followers_count: number;
// }

// interface ProfileData {
//   teacherIs: Teacher;
//   skills: Skill[];
//   certifications: Certification[];
//   educations: Education;
// }

// export default function Profile() {
//   // State to store the fetched data
//   const [data, setData] = useState<ProfileData | null>(null);

//   // Fetch data from API (simulated here with a placeholder URL)
//   useEffect(() => {
//     const fetchData = async () => {

//       // const res = await fetch('http://localhost:8004/api/v1/profile/allis'); // Replace with your API endpoint
//       const token = Cookies.get('token');
//       const res = await fetch('http://localhost:8004/api/v1/profile/allis',{
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         }
//       }); // Replace with your API endpoint
//       const jsonData: ProfileData = await res.json();
//       setData(jsonData);
//     };

//     fetchData();
//   }, []);

//   if (!data) {
//     return <div>Loading...</div>;
//   }
//   console.log(data)

//   const {
//     teacherIs,
//     skills,
//     certifications,
//     educations,
//   } = data;

//   return (
//     <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg space-y-8">
//       {/* Profile Header */}
//       <div className="flex items-center space-x-6 ">
//         <Image
//           src={`http://localhost:8004/${teacherIs.profile_picture_url}`}
//           alt="Profile Picture"
//           width={150}
//           height={150}
//           className=" rounded-full "
//         />
//         <div className='flex flex-col '>
//           <h1 className="text-3xl font-bold">{teacherIs.username}</h1>
//           <p className="text-gray-600">Location: {teacherIs.location}</p>
//           {/* <p className="text-gray-600">DOB: {new Date(teacherIs.date_of_birth).toLocaleDateString()}</p> */}
//         </div>

//         <div>

//         <h3 className="text-3xl font-bold px-10">{"Followers"}</h3>
//         <p className="text-gray-600">60</p>
//         </div>
//         <div>

//         <h3 className="text-3xl font-bold">{"Following"}</h3>
//         <p className="text-gray-600">100</p>
//         </div>
//       </div>
//          <div>
//           <h3>Bio:</h3>
//           <p className="text-gray-600">{teacherIs.bio}</p>
//          </div>

//       {/* Skills */}
//       <div>
//         <h2 className="text-2xl font-semibold">Skills</h2>
//         <ul className=" pl-5 flex h-20 w-full border border-red-600  ">
//           {skills.map((skill) => (
//             <li key={skill.id} className="text-gray-600 px-5">{skill.name}</li>
//           ))}
//         </ul>
//       </div>

//       {/* Certifications */}
//       <div>
//         <h2 className="text-2xl font-semibold">Certifications</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {certifications.map((cert) => (
//             <div key={cert.id} className="p-4 border rounded-lg shadow-sm">
//               <a href={cert.certi_path_images} target="_blank" rel="noopener noreferrer">
//                 <Image
//                   src={`http://localhost:8004/${cert.certi_path_images}`}
//                   alt="Certification"
//                   width={300}
//                   height={200}
//                   className="object-cover rounded-md"
//                 />
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Education */}
//       <div>
//         <h2 className="text-2xl font-semibold">Education</h2>
//         <p className="text-gray-600">Degree: {educations.degree}</p>
//         <p className="text-gray-600">University: {educations.university}</p>
//         <p className="text-gray-600">Graduation Year: {educations.graduation_year}</p>
//       </div>

//       {/* Action Button */}
//       <div>
//         <Button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
//           Edit Profile
//         </Button>
//       </div>
//     </div>
//   );
// }
