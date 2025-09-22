"use client";

// "use client";

import React, { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { str } from "@/app/store/slices/slice";
import { formatDateToCustomString } from "@/app/main/Friend/component/getlocaltimeobj";
import { followTouser } from "@/app/main/Friend/component/followtorew";
import { Button } from "@/components/ui/button";
import Cookies from "js-cookie";

type Certification = {
  id: number;
  certi_path_images: string;
  certi_type: string;
  text: string;
  teacher_id: number;
};

type Skill = {
  id: number;
  name: string;
};

type Education = {
  id: number;
  degree: string;
  university: string;
  graduation_year: number;
  teacher_id: number;
};

interface Interface_Follows{
  flwrs_count:number
  follow_back: []
  followers: []
  following:[]
  following_count:number
}
interface Uni {
  contact_number: number;
  created_at: string;
  departments: any[]; 
  description: string;
  emails: string;
  facebook_url: string;
  followers_count: number;
  id: number;
  instagram_url: string;
  linkedin_url: string;
  logo_url: string;
  updated_at: string;
  username: string;
  verified: boolean;
  website: string;
  followers: Interface_Follows;
  type:str
}

type ProfileData = {
  teacherIs: {
    bio: string;
    username: string;
    years_of_experience: number;
    location: string;
    profile_picture_url: string;
    email: string;
    date_of_birth: string;
    followers_count: number;
    following_count: number;
    institutes_followed_count: number;
    subjects_of_interest: string;
    type:str
  };
  certifications: Certification[];
  skills: Skill[];
  educations: Education;
  followers: any;
};

const getFollowers = async (username: string) => {
  try {
    const response = await fetch(`http://localhost:8005/api/v1/relations/getFollower/${username}`);
    if (response.status === 404) throw new Error("User not found");
    if (!response.ok) {
      const error = (await response.json()) as { detail: string };
      throw new Error(error.detail);
    }
    return await response.json();
  } catch (error) {
    console.error((error as { message: string }).message);
    return null;
  }
};

const ProfileUser = ({ username }: { username: string }) => {
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [uniData, setUniData] = useState<Uni | null>(null);
  const [refresh, setRefresh] = useState(true)

  const ActualUserUsernameIs= Cookies.get('username')
  useEffect(() => {
    const fetchUser = async () => {
      try {
        let response = await fetch(`http://localhost:8004/api/v1/profile/getProfileData/${username}`);
        if (response.status === 404) {
          response = await fetch(`http://localhost:8006/api/v1/profile/getprofilebyname/${username}`);
          if (response.status === 404) throw new Error("User not found");
        }

        if (!response.ok) {
          const error = (await response.json()) as { detail: string };
          throw new Error(error.detail);
        }

        const data = await response.json();
        console.log("dataIs ",data)
        if ("website" in data) {
            console.log("Hello")
          const followersData = await getFollowers(username);
          console.log("followersData", followersData);
          setUniData({ ...data, followers: followersData , type:"uni"});
        } else {
          const followersData = await getFollowers(username);
          console.log(followersData)
          setProfileData({ ...data, followers: followersData, teacherIs: { ...data.teacherIs, type: "teacher" } });
        }
      } catch (error) {
        console.error((error as { message: string }).message);
      }
    };

    fetchUser();
  }, [username]);
  // console.log("pf",profileData )
  const handleFollowUser=async (username:str)=>{
       
      const timeZoneInfoIs=Intl.DateTimeFormat().resolvedOptions().timeZone;
      const datetime=formatDateToCustomString(new Date())
  
      const result =await  followTouser(username,datetime,timeZoneInfoIs , "to")
      
      if (typeof result === "string") {
        console.log("sorry sir there is an error plz try again ", result);
      } else {
        console.log("followed successfully ", result);
        if (profileData && profileData.teacherIs.type === "teacher") {
          setProfileData((prevData) => {
            if (!prevData) return prevData;
            return {
              ...prevData,
              followers: {
                ...prevData.followers,
                flwrs_count: prevData.followers.flwrs_count + 1,
              },
            };
          });
        }
        else {
          setUniData((prevData) => {
            if (!prevData) return prevData;
            return {
              ...prevData,
              followers: {
                ...prevData.followers,
                flwrs_count: prevData.followers.flwrs_count + 1,
              },
            };
          });
        }
      }

    }
    const handleFollowBackUser=async (usernamee:str)=>{
      const timeZoneInfoIs=Intl.DateTimeFormat().resolvedOptions().timeZone;
      const datetime=formatDateToCustomString(new Date())

      const result =await  followTouser(usernamee,datetime,timeZoneInfoIs,"back")
      
      if (typeof result === "string") {
        console.log("sorry sir there is an error plz try again ", result);
      }
       else {
        console.log("followed successfully ", result);
        console.log("inside ,back ")
        console.log(profileData)
        if (profileData && profileData.teacherIs.type === "teacher") {
          console.log("inside")
          setRefresh(!false)
          // setProfileData((prevData) => {
          //   if (!prevData) return prevData;
          //   return {
          //     ...prevData,
          //     followers: {
          //       ...prevData.followers,
          //       // flwrs_count: prevData.followers.flwrs_count + 1,
          //     },
          //   };
          // });
        }
        else {
          setRefresh(!false)
          // setUniData((prevData) => {
          //   if (!prevData) return prevData;
          //   return {
          //     ...prevData,
          //     followers: {
          //       ...prevData.followers,
          //       flwrs_count: prevData.followers.flwrs_count + 1,
          //     },
          //   };
          // });
        }
      }
    }

    // const handleFollowBackUser()  

//   print()
//   if (!profileData && !uniData) return <div>  Loading .....</div>;
  // console.log("uniData",uniData)
  // console.log("profileData",profileData)
  // If university data is available
  console.log(refresh)
  if (uniData) {
    const { username, description, followers, logo_url, website, contact_number, emails, facebook_url, linkedin_url , } = uniData;

    return (
      <div className="container mx-auto p-6">
        {/* University Profile Header */}
        <div className="flex items-center space-x-6 mb-8 bg-gray-800 text-white p-6 rounded-lg shadow-lg">
          <Avatar className="w-32 h-32 border-4 border-white">
            <AvatarImage src={`http://localhost:8006/${logo_url}`} alt={username} />
          </Avatar>
          <div className="flex flex-col space-y-3">
            <h1 className="text-3xl font-bold">{username}</h1>
            <p className="text-lg text-gray-300">{description || "No description available."}</p>
            <div className="text-sm flex items-center space-x-3">
              <span className="font-semibold">Followers:</span>
              <span>{followers.flwrs_count}</span>
              <span className="font-semibold">Following:</span>
              <span>{followers.following_count}</span>
            </div>
            { followers.followers.filter((item)=>(item[1]==ActualUserUsernameIs)).length==1 ? 
            <Button className="bg-blue-500 w-20" >friend </Button>:
              followers?.following?.filter((item: any) => (item[1] == ActualUserUsernameIs)).length >0 ? 
            <Button className="bg-blue-500 w-20" onClick={()=>handleFollowUser(username)}>Follow Back </Button>
            : 
            // <></>
            <Button className="bg-blue-500 w-20 " onClick={()=>handleFollowBackUser(username)}>Follow </Button>
            }
            {/* <Button className="bg-blue-500 " onClick={()=>handleFollowUser(username)}>Follow </Button> */}
          </div>
        </div>

        {/* University Contact Details */}
        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <p>
                <strong>Contact Number:</strong> {contact_number || "N/A"}
              </p>
              <p>
                <strong>Emails:</strong> {emails || "N/A"}
              </p>
              <p>
                <strong>Website:</strong> <a href={website} className="text-blue-500 underline">{website || "No website provided"}</a>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Social Media Links */}
        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <CardTitle>Social Media</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-4">
              {facebook_url && (
                <a href={facebook_url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                  Facebook
                </a>
              )}
              {linkedin_url && (
                <a href={linkedin_url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                  LinkedIn
                </a>
              )}
            </div>
          </CardContent>
        </Card>

        {/* University Departments Section */}
        {uniData.departments.length > 0 && (
          <Card className="mb-6 shadow-lg">
            <CardHeader>
              <CardTitle>Departments</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-6">
                {uniData.departments.map((department, index) => (
                  <li key={index} className="text-gray-700">{department}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* University Followers Section */}
        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <CardTitle>Followers</CardTitle>
          </CardHeader>
          <CardContent>
            {/* <div className="space-y-2">
              <div className="text-gray-700">Total Followers: {followers.flwrs_count}</div>
              <div className="text-gray-700">Total Following: {followers.following_count}</div>
            </div> */}
          </CardContent>
        </Card>
      </div>
    );
  }
  if (profileData){
    const { teacherIs, certifications, skills, educations , followers } = profileData;
    
     
    // const hmm =  followers.followers.filter((item:any)=>(item.username=="University of central Punjab"))
    // console.log("hmm", hmm , ActualUserUsernameIs)
    return (
  
      <div className="container mx-auto p-6">
        {/* Profile Header */}
        <div className="flex items-center space-x-6 mb-8">
          <Avatar className="w-24 h-24">
            <AvatarImage src={`http://localhost:8004/${teacherIs.profile_picture_url}`} alt={teacherIs.username} />
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">{teacherIs.username}</h1>
            <p className="text-sm text-gray-600">{teacherIs.location}</p>
            <p className="text-sm text-gray-600">{teacherIs.email}</p>
          </div>
          <div className="flex flex-col space-y-1">
            <div className="text-sm">
              <strong>Followers:</strong> {followers.flwrs_count}
            </div>
            <div className="text-sm">
              <strong>Following:</strong> {followers.following_count}
            </div>
            { followers.followers.filter((item:any)=>(item[1]==ActualUserUsernameIs)).length==1 ?  
              <Button className="bg-blue-500 " >Friends </Button> :(
            followers?.following?.filter((item: any) => item[1] == ActualUserUsernameIs).length >0 ? 
            <Button className="bg-blue-500 " onClick={()=>handleFollowBackUser(teacherIs.username)}>Follow Back </Button>
            : 
            <Button className="bg-blue-500 " onClick={()=>handleFollowUser(teacherIs.username)}>Follow </Button>
            )}
          </div>
        </div>
  
        {/* Bio Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Bio</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{teacherIs.bio || "No bio provided."}</p>
          </CardContent>
        </Card>
  
        {/* Education Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Education</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              <strong>Degree:</strong> {educations.degree}
            </p>
            <p>
              <strong>University:</strong> {educations.university}
            </p>
            <p>
              <strong>Graduation Year:</strong> {educations.graduation_year}
            </p>
          </CardContent>
        </Card>
  
        {/* Certifications Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            {certifications.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {certifications.map((cert) => (
                  <div key={cert.id} className="p-4 bg-gray-100 rounded-lg">
                    {cert.certi_type === "pdf" ? (
                      <a href={cert.certi_path_images} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
                        View PDF Certification
                      </a>
                    ) : (
                      <img src={`http://localhost:8004/${cert.certi_path_images}`} alt={`Certification ${cert.id}`} className="rounded-md" />
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p>No certifications available.</p>
            )}
          </CardContent>
        </Card>
  
        {/* Skills Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill.id} className="bg-blue-600 text-white">
                  {skill.name}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
  
        {/* Experience Section */}
        <Card>
          <CardHeader>
            <CardTitle>Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <p>
              <strong>Years of Experience:</strong> {teacherIs.years_of_experience}
            </p>
            <p>
              <strong>Subjects of Interest:</strong> {teacherIs.subjects_of_interest}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  
  return <div>Loading...</div>;
};
}
export default ProfileUser;









// import React, { useEffect, useState } from "react";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// import { str } from "@/app/store/slices/slice";
// import { formatDateToCustomString } from "@/app/main/Friend/component/getlocaltimeobj";
// import { followTouser } from "@/app/main/Friend/component/followtorew";
// import { Button } from "@/components/ui/button";

// type Certification = {
//   id: number;
//   certi_path_images: string;
//   certi_type: string;
//   text: string;
//   teacher_id: number;
// };

// type Skill = {
//   id: number;
//   name: string;
// };

// type Education = {
//   id: number;
//   degree: string;
//   university: string;
//   graduation_year: number;
//   teacher_id: number;
// };

// interface Uni {
//   contact_number: number;
//   created_at: string;
//   departments: any[]; 
//   description: string;
//   emails: string;
//   facebook_url: string;
//   followers_count: number;
//   id: number;
//   instagram_url: string;
//   linkedin_url: string;
//   logo_url: string;
//   updated_at: string;
//   username: string;
//   verified: boolean;
//   website: string;
//   followers: any;
//   type:str
// }

// type ProfileData = {
//   teacherIs: {
//     bio: string;
//     username: string;
//     years_of_experience: number;
//     location: string;
//     profile_picture_url: string;
//     email: string;
//     date_of_birth: string;
//     followers_count: number;
//     following_count: number;
//     institutes_followed_count: number;
//     subjects_of_interest: string;
//     type:str
//   };
//   certifications: Certification[];
//   skills: Skill[];
//   educations: Education;
//   followers: any;
// };

// const getFollowers = async (username: string) => {
//   try {
//     const response = await fetch(`http://localhost:8005/api/v1/relations/getFollower/${username}`);
//     if (response.status === 404) throw new Error("User not found");
//     if (!response.ok) {
//       const error = (await response.json()) as { detail: string };
//       throw new Error(error.detail);
//     }
//     return await response.json();
//   } catch (error) {
//     console.error((error as { message: string }).message);
//     return null;
//   }
// };

// const ProfileUser = ({ username }: { username: string }) => {
//   const [profileData, setProfileData] = useState<ProfileData | null>(null);
//   const [uniData, setUniData] = useState<Uni | null>(null);

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         let response = await fetch(`http://localhost:8004/api/v1/profile/getProfileData/${username}`);
//         if (response.status === 404) {
//           response = await fetch(`http://localhost:8006/api/v1/profile/getprofilebyname/${username}`);
//           if (response.status === 404) throw new Error("User not found");
//         }

//         if (!response.ok) {
//           const error = (await response.json()) as { detail: string };
//           throw new Error(error.detail);
//         }

//         const data = await response.json();
//         console.log("dataIs ",data)
//         if ("website" in data) {
//             console.log("Hello")
//           const followersData = await getFollowers(username);
//           console.log("followersData", followersData);
//           setUniData({ ...data, followers: followersData , type:"uni"});
//         } else {
//           const followersData = await getFollowers(username);
//           console.log(followersData)
//           setProfileData({ ...data, followers: followersData , type:"teacher" });
//         }
//       } catch (error) {
//         console.error((error as { message: string }).message);
//       }
//     };

//     fetchUser();
//   }, [username]);
//   // console.log("pf",profileData )
//   const handleFollowUser=async (username:str)=>{
       
//       const timeZoneInfoIs=Intl.DateTimeFormat().resolvedOptions().timeZone;
//       const datetime=formatDateToCustomString(new Date())
  
//       const result =await  followTouser(username,datetime,timeZoneInfoIs)
      
//       if (typeof result === "string") {
//         console.log("sorry sir there is an error plz try again ", result);
//       } else {
//         console.log("followed successfully ", result);
//         if (profileData && profileData.teacherIs.type === "teacher") {
//           setProfileData((prevData) => {
//             if (!prevData) return prevData;
//             return {
//               ...prevData,
//               followers: {
//                 ...prevData.followers,
//                 flwrs_count: prevData.followers.flwrs_count + 1,
//               },
//             };
//           });
//         }
//         else {
//           setUniData((prevData) => {
//             if (!prevData) return prevData;
//             return {
//               ...prevData,
//               followers: {
//                 ...prevData.followers,
//                 flwrs_count: prevData.followers.flwrs_count + 1,
//               },
//             };
//           });
//         }
//       }

//     }

// //   print()
// //   if (!profileData && !uniData) return <div>  Loading .....</div>;

//   // If university data is available
//   if (uniData) {
//     const { username, description, followers, logo_url, website, contact_number, emails, facebook_url, linkedin_url , } = uniData;

//     return (
//       <div className="container mx-auto p-6">
//         {/* University Profile Header */}
//         <div className="flex items-center space-x-6 mb-8 bg-gray-800 text-white p-6 rounded-lg shadow-lg">
//           <Avatar className="w-32 h-32 border-4 border-white">
//             <AvatarImage src={`http://localhost:8006/${logo_url}`} alt={username} />
//           </Avatar>
//           <div className="flex flex-col space-y-3">
//             <h1 className="text-3xl font-bold">{username}</h1>
//             <p className="text-lg text-gray-300">{description || "No description available."}</p>
//             <div className="text-sm flex items-center space-x-3">
//               <span className="font-semibold">Followers:</span>
//               <span>{followers.flwrs_count}</span>
//               <span className="font-semibold">Following:</span>
//               <span>{followers.following_count}</span>
//             </div>
//             <Button className="bg-blue-500 " onClick={()=>handleFollowUser(username)}>Follow </Button>
//           </div>
//         </div>

//         {/* University Contact Details */}
//         <Card className="mb-6 shadow-lg">
//           <CardHeader>
//             <CardTitle>Contact Information</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               <p>
//                 <strong>Contact Number:</strong> {contact_number || "N/A"}
//               </p>
//               <p>
//                 <strong>Emails:</strong> {emails || "N/A"}
//               </p>
//               <p>
//                 <strong>Website:</strong> <a href={website} className="text-blue-500 underline">{website || "No website provided"}</a>
//               </p>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Social Media Links */}
//         <Card className="mb-6 shadow-lg">
//           <CardHeader>
//             <CardTitle>Social Media</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex space-x-4">
//               {facebook_url && (
//                 <a href={facebook_url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
//                   Facebook
//                 </a>
//               )}
//               {linkedin_url && (
//                 <a href={linkedin_url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
//                   LinkedIn
//                 </a>
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* University Departments Section */}
//         {uniData.departments.length > 0 && (
//           <Card className="mb-6 shadow-lg">
//             <CardHeader>
//               <CardTitle>Departments</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <ul className="list-disc pl-6">
//                 {uniData.departments.map((department, index) => (
//                   <li key={index} className="text-gray-700">{department}</li>
//                 ))}
//               </ul>
//             </CardContent>
//           </Card>
//         )}

//         {/* University Followers Section */}
//         <Card className="mb-6 shadow-lg">
//           <CardHeader>
//             <CardTitle>Followers</CardTitle>
//           </CardHeader>
//           <CardContent>
//             {/* <div className="space-y-2">
//               <div className="text-gray-700">Total Followers: {followers.flwrs_count}</div>
//               <div className="text-gray-700">Total Following: {followers.following_count}</div>
//             </div> */}
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }
//   if (profileData){
//     const { teacherIs, certifications, skills, educations , followers } = profileData;
    
//     return (
  
//       <div className="container mx-auto p-6">
//         {/* Profile Header */}
//         <div className="flex items-center space-x-6 mb-8">
//           <Avatar className="w-24 h-24">
//             <AvatarImage src={`http://localhost:8004/${teacherIs.profile_picture_url}`} alt={teacherIs.username} />
//           </Avatar>
//           <div>
//             <h1 className="text-2xl font-bold">{teacherIs.username}</h1>
//             <p className="text-sm text-gray-600">{teacherIs.location}</p>
//             <p className="text-sm text-gray-600">{teacherIs.email}</p>
//           </div>
//           <div className="flex flex-col space-y-1">
//             <div className="text-sm">
//               <strong>Followers:</strong> {followers.flwrs_count}
//             </div>
//             <div className="text-sm">
//               <strong>Following:</strong> {followers.following_count}
//             </div>
//             <Button className="bg-blue-500 " onClick={()=>handleFollowUser(teacherIs.username)}>Follow </Button>

//           </div>
//         </div>
  
//         {/* Bio Section */}
//         <Card className="mb-6">
//           <CardHeader>
//             <CardTitle>Bio</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p>{teacherIs.bio || "No bio provided."}</p>
//           </CardContent>
//         </Card>
  
//         {/* Education Section */}
//         <Card className="mb-6">
//           <CardHeader>
//             <CardTitle>Education</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p>
//               <strong>Degree:</strong> {educations.degree}
//             </p>
//             <p>
//               <strong>University:</strong> {educations.university}
//             </p>
//             <p>
//               <strong>Graduation Year:</strong> {educations.graduation_year}
//             </p>
//           </CardContent>
//         </Card>
  
//         {/* Certifications Section */}
//         <Card className="mb-6">
//           <CardHeader>
//             <CardTitle>Certifications</CardTitle>
//           </CardHeader>
//           <CardContent>
//             {certifications.length > 0 ? (
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 {certifications.map((cert) => (
//                   <div key={cert.id} className="p-4 bg-gray-100 rounded-lg">
//                     {cert.certi_type === "pdf" ? (
//                       <a href={cert.certi_path_images} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
//                         View PDF Certification
//                       </a>
//                     ) : (
//                       <img src={`http://localhost:8004/${cert.certi_path_images}`} alt={`Certification ${cert.id}`} className="rounded-md" />
//                     )}
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <p>No certifications available.</p>
//             )}
//           </CardContent>
//         </Card>
  
//         {/* Skills Section */}
//         <Card className="mb-6">
//           <CardHeader>
//             <CardTitle>Skills</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex flex-wrap gap-2">
//               {skills.map((skill) => (
//                 <Badge key={skill.id} className="bg-blue-600 text-white">
//                   {skill.name}
//                 </Badge>
//               ))}
//             </div>
//           </CardContent>
//         </Card>
  
//         {/* Experience Section */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Experience</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p>
//               <strong>Years of Experience:</strong> {teacherIs.years_of_experience}
//             </p>
//             <p>
//               <strong>Subjects of Interest:</strong> {teacherIs.subjects_of_interest}
//             </p>
//           </CardContent>
//         </Card>
//       </div>
//     );
  
//   return <div>Loading...</div>;
// };
// }
// export default ProfileUser;







































// "use client";

// import React, { useEffect, useState } from "react";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

// type Certification = {
//   id: number;
//   certi_path_images: string;
//   certi_type: string;
//   text: string;
//   teacher_id: number;
// };

// type Skill = {
//   id: number;
//   name: string;
// };

// type Education = {
//   id: number;
//   degree: string;
//   university: string;
//   graduation_year: number;
//   teacher_id: number;
// };

// interface Uni {
//     contact_number: number;
//     created_at: string;
//     departments: any[]; // An empty array is provided, you might want to be more specific about the items in the array
//     description: string;
//     emails: string;
//     facebook_url: string;
//     followers_count: number;
//     id: number;
//     instagram_url: string;
//     linkedin_url: string;
//     logo_url: string;
//     updated_at: string;
//     username: string;
//     verified: boolean;
//     website: string;
//     followers:any
//   }
  

// type ProfileData = {
//   teacherIs: {
//     bio: string;
//     username: string;
//     years_of_experience: number;
//     location: string;
//     profile_picture_url: string;
//     email: string;
//     date_of_birth: string;
//     followers_count: number;
//     following_count: number;
//     institutes_followed_count: number;
//     subjects_of_interest: string;
//   };
//   certifications: Certification[];
//   skills: Skill[];
//   educations: Education;
//   followers:any
// };

// const getFollowers = async (username: string) => {
//   try {
//     const response = await fetch(`http://localhost:8005/api/v1/relations/getFollower/${username}`);
//     if (response.status === 404) throw new Error("User not found");
//     if (!response.ok) {
//       const error = (await response.json()) as { detail: string };
//       throw new Error(error.detail);
//     }
//     return await response.json();
//   } catch (error) {
//     console.error((error as { message: string }).message);
//     return null;
//   }
// };

// const ProfileUser = ({ username }: { username: string }) => {
//   const [profileData, setProfileData] = useState<ProfileData | null>(null);
//   const [uniData,setuniprofile]=useState< Uni| null>(null)

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         let response = await fetch(`http://localhost:8004/api/v1/profile/getProfileData/${username}`);
//         if (response.status === 404) {
//           response = await fetch(`http://localhost:8006/api/v1/profile/getprofilebyname/${username}`);
//           if (response.status === 404) throw new Error("User not found");
//         }

//         if (!response.ok) {
//           const error = (await response.json()) as { detail: string };
//           throw new Error(error.detail);
//         }

//         const data = await response.json();
//         if ("website" in data){
            
//             const followersData = await getFollowers(username);
//             setuniprofile({...data ,followers: followersData})

//         }
//         else{

//         // console.log("data IS",data)
//         const followersData = await getFollowers(username);
//         // console.log("followersData IS", followersData)
//         setProfileData({ ...data, followers: followersData });
//         }
//       } catch (error) {
//         console.error((error as { message: string }).message);
//       }
//     };

//     fetchUser();
//   }, [username]);
  


//   if (!profileData && !uniData )  return <div>Loading .....</div>;
  
//   if (profileData){
//   const { teacherIs, certifications, skills, educations , followers } = profileData;
//   }
//   else{
//     const {}   =uniData
//   }
//   return (

//     <div className="container mx-auto p-6">
//       {/* Profile Header */}
//       <div className="flex items-center space-x-6 mb-8">
//         <Avatar className="w-24 h-24">
//           <AvatarImage src={`http://localhost:8004/${teacherIs.profile_picture_url}`} alt={teacherIs.username} />
//         </Avatar>
//         <div>
//           <h1 className="text-2xl font-bold">{teacherIs.username}</h1>
//           <p className="text-sm text-gray-600">{teacherIs.location}</p>
//           <p className="text-sm text-gray-600">{teacherIs.email}</p>
//         </div>
//         <div className="flex flex-col space-y-1">
//           <div className="text-sm">
//             <strong>Followers:</strong> {followers.flwrs_count}
//           </div>
//           <div className="text-sm">
//             <strong>Following:</strong> {followers.following_count}
//           </div>
//         </div>
//       </div>

//       {/* Bio Section */}
//       <Card className="mb-6">
//         <CardHeader>
//           <CardTitle>Bio</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <p>{teacherIs.bio || "No bio provided."}</p>
//         </CardContent>
//       </Card>

//       {/* Education Section */}
//       <Card className="mb-6">
//         <CardHeader>
//           <CardTitle>Education</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <p>
//             <strong>Degree:</strong> {educations.degree}
//           </p>
//           <p>
//             <strong>University:</strong> {educations.university}
//           </p>
//           <p>
//             <strong>Graduation Year:</strong> {educations.graduation_year}
//           </p>
//         </CardContent>
//       </Card>

//       {/* Certifications Section */}
//       <Card className="mb-6">
//         <CardHeader>
//           <CardTitle>Certifications</CardTitle>
//         </CardHeader>
//         <CardContent>
//           {certifications.length > 0 ? (
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               {certifications.map((cert) => (
//                 <div key={cert.id} className="p-4 bg-gray-100 rounded-lg">
//                   {cert.certi_type === "pdf" ? (
//                     <a href={cert.certi_path_images} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
//                       View PDF Certification
//                     </a>
//                   ) : (
//                     <img src={`http://localhost:8004/${cert.certi_path_images}`} alt={`Certification ${cert.id}`} className="rounded-md" />
//                   )}
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <p>No certifications available.</p>
//           )}
//         </CardContent>
//       </Card>

//       {/* Skills Section */}
//       <Card className="mb-6">
//         <CardHeader>
//           <CardTitle>Skills</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="flex flex-wrap gap-2">
//             {skills.map((skill) => (
//               <Badge key={skill.id} className="bg-blue-600 text-white">
//                 {skill.name}
//               </Badge>
//             ))}
//           </div>
//         </CardContent>
//       </Card>

//       {/* Experience Section */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Experience</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <p>
//             <strong>Years of Experience:</strong> {teacherIs.years_of_experience}
//           </p>
//           <p>
//             <strong>Subjects of Interest:</strong> {teacherIs.subjects_of_interest}
//           </p>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default ProfileUser;








// "use client"

// import { str } from "@/app/store/slices/slice";
// import React, { useEffect } from "react";


// const getFollowers =async (username:string)=>{
//       try{
//         const response_3=await fetch(`http://localhost:8005/api/v1/relations/getFollower/${username}`)
//         if (response_3.status === 404) {
//           throw new Error("User not found");
//         }
//         if (!response_3.ok) {
//           const error = (await response_3.json()) as { detail: string };
//           throw new Error(error.detail);
//         } else {
//           const data_3 = await response_3.json();
//           console.log(data_3);
//         }
//       }
//       catch(error){
//         console.log((error as {message:string}).message);
//       }

// }


// const ProfileUser = ({ username }: { username: str }) => {
    
//   useEffect(() => {
//     const fetchUser = async () => {
//         try{
//       const response = await fetch(
//         `http://localhost:8004/api/v1/profile/getProfileData/${username}`
//       );
//       console.log("res",response.status);
//       if (response.status === 404) {
//         console.log("inside to uni")
//         const response_2 = await fetch(
//           `http://localhost:8006/api/v1/profile/getprofilebyname/${username}`
//         );
//         console.log("uni user ",response_2.status)
//         if (response_2.status === 404) {
//           throw new Error("User not found  what ");
//         }
//         if (!response_2.ok) {
//           const error = (await response.json()) as { detail: string };
//           throw new Error(error.detail);
//         } else {
          
//           const data_2 = await response_2.json();
//           console.log("uni Data",data_2);
//           const result= await getFollowers(username)
//         }
//       }
//       if (!response.ok) {
//         const error = (await response.json()) as { detail: string };
//         throw new Error(error.detail);
//       } else {
//         const data = await response.json();
//         console.log(data);
//         const  result_2= await getFollowers(username)
//         // return data;
//       }
//     }
//     catch(error){
//         console.log((error as {message:string}).message);
//         // console.log((error as {message:string}).message);
//     }
// }
//     fetchUser();
//   });

//   return <div>Profile</div>;
// };

// export default ProfileUser;
