"use client";
import React, { useState } from "react";
import { timezoneAware_Type, timeZoneinfo } from "./gettimezone";
import { sendjobpostdata } from "./sendpostdata";
import Cookies from "js-cookie";
import { str } from "@/app/store/slices/slice";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type postjobDataCreate_type = {
  title: str;
  description: str;
  location: str;
  skills_required: str;
  experience_needed: str;
  employment_type: str;
  salary_range: str;
  application_deadline: str;
  quiz_date: str;
  quiz_duration: number;
};

export type postjobDataCreate_type_2 = {
  title: str;
  description: str;
  location: str;
  skills_required: str[];
  experience_needed: str;
  employment_type: str;
  salary_range: str;
  application_deadline: str;
  quiz_date: str;
  quiz_duration: number;
};

const UserFeed = () => {
  const [timeZone, setTimeZone] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPost, setNewPost] = useState<postjobDataCreate_type>({
    title: "",
    description: "",
    location: "",
    skills_required: "",
    experience_needed: "",
    employment_type: "",
    salary_range: "",
    application_deadline: "",
    quiz_date: "",
    quiz_duration: 0,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setNewPost({ ...newPost, [e.target.name]: e.target.value });
  };

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const userTimeZone: timezoneAware_Type = timeZoneinfo();
      const token = Cookies.get("token");

      if (!token) {
        throw new Error("Authentication token not found");
      }

      const newPostData: postjobDataCreate_type_2 = {
        ...newPost,
        skills_required: newPost.skills_required.split(",").map((item) => item.trim()).filter((item) => item),
      };
      
      const response = await sendjobpostdata(token, newPostData, userTimeZone.timezone);

      setNewPost({
        title: "",
        description: "",
        location: "",
        skills_required: "",
        experience_needed: "",
        employment_type: "",
        salary_range: "",
        application_deadline: "",
        quiz_date: "",
        quiz_duration: 0,
      });

      setIsModalOpen(false);
    } catch (error) {
      console.error("Error submitting post:", error);
      alert("Failed to create post. Please try again.");
    }
  };

  return (
    <>
      <div className="mb-4">
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-auto bg-blue-500  text-white px-6 py-3 rounded-md hover:bg-blue-600 transition-colors"
        >
          Create Job Post
        </button>
      </div>

      {isModalOpen && (
        <div className="h-[90%] fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-2xl p-8 bg-gray-900 rounded-lg shadow-lg relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            <h2 className="text-3xl font-extrabold text-center text-white mb-6">
              Create Job Post
            </h2>

            <form onSubmit={handlePostSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title" className="text-white">Title</Label>
                  <Input
                    id="title"
                    name="title"
                    value={newPost.title}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="location" className="text-white">Location</Label>
                  <Input
                    id="location"
                    name="location"
                    value={newPost.location}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="employment_type" className="text-white">Employment Type</Label>
                  <select
                    id="employment_type"
                    name="employment_type"
                    value={newPost.employment_type}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 text-white rounded-md border border-gray-600"
                  >
                    <option value="">Select Type</option>
                    <option value="full-time">Full Time</option>
                    <option value="part-time">Part Time</option>
                    <option value="contract">Contract</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="salary_range" className="text-white">Salary Range</Label>
                  <Input
                    id="salary_range"
                    name="salary_range"
                    value={newPost.salary_range}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white"
                  />
                </div>

                <div className="col-span-2">
                  <Label htmlFor="skills_required" className="text-white">Required Skills (comma-separated)</Label>
                  <Input
                    id="skills_required"
                    name="skills_required"
                    value={newPost.skills_required}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white"
                    placeholder="e.g. JavaScript, React, Node.js"
                  />
                </div>

                <div className="col-span-2">
                  <Label htmlFor="description" className="text-white">Description</Label>
                  <textarea
                    id="description"
                    name="description"
                    value={newPost.description}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 text-white rounded-md border border-gray-600 h-32"
                  />
                </div>

                <div>
                  <Label htmlFor="application_deadline" className="text-white">Application Deadline</Label>
                  <Input
                    type="datetime-local"
                    id="application_deadline"
                    name="application_deadline"
                    value={newPost.application_deadline}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="quiz_date" className="text-white">Quiz Date</Label>
                  <Input
                    type="datetime-local"
                    id="quiz_date"
                    name="quiz_date"
                    value={newPost.quiz_date}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="quiz_duration" className="text-white">Quiz Duration (minutes)</Label>
                  <select
                    id="quiz_duration"
                    name="quiz_duration"
                    value={newPost.quiz_duration}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 text-white rounded-md border border-gray-600"
                  >
                    <option value={0}>Select Duration</option>
                    <option value={30}>30 Minutes</option>
                    <option value={60}>60 Minutes</option>
                    <option value={120}>120 Minutes</option>
                    <option value={180}>180 Minutes</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-4 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 w-20 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Create Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default UserFeed;




// "use client";
// import React, { useState } from "react";
// import { timezoneAware_Type, timeZoneinfo } from "./gettimezone";
// import { sendjobpostdata, } from "./sendpostdata";
// import Cookies from "js-cookie";
// import { int, str } from "@/app/store/slices/slice";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {DateTime}  from "luxon"

// export type postjobDataCreate_type={
//   title: str,
//   description: str,
//   location: str,
//   skills_required: str,
//   experience_needed: str,
//   employment_type: str,
//   salary_range: str,
//   application_deadline: str,
//   quiz_date: str,
//   quiz_duration: 0,
// }
// export type postjobDataCreate_type_2={
//   title: str,
//   description: str,
//   location: str,
//   skills_required: str[],
//   experience_needed: str,
//   employment_type: str,
//   salary_range: str,
//   application_deadline: str,
//   quiz_date: str,
//   quiz_duration: 0,
// }

// const UserFeed = () => {
//   const [timeZone, setTimeZone] = useState<string | null>(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   // const [errors, setErrors] = useState<Partial<postjobDataCreate_type>>({});
//   const [newPost, setNewPost] = useState<postjobDataCreate_type>({
//     title: "",
//     description: "",
//     location: "",
//     skills_required: '',
//     experience_needed: "",
//     employment_type: "",
//     salary_range: "",
//     application_deadline: "",
//     quiz_date: "",
//     quiz_duration: 0,
//   });

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     setNewPost({ ...newPost, [e.target.name]: e.target.value });
//     // Clear error when user starts typing
//     // if (errors[e.target.name as keyof postjobDataCreate_type]) {
//     //   setErrors({ ...errors, [e.target.name]: "" });
//     // }
//   };

//   // const validateForm = () => {
//   //   const newErrors: Partial<postjobDataCreate_type> = {};
    
//     // if (!newPost.title.trim()) newErrors.title = "Title is required";
//     // if (!newPost.description.trim()) newErrors.description = "Description is required";
//     // if (!newPost.location.trim()) newErrors.location = "Location is required";
//     // if (!newPost.skills_required.trim()) newErrors.skills_required = "Skills are required";
//     // if (!newPost.experience_needed.trim()) newErrors.experience_needed = "Experience is required";
//     // if (!newPost.employment_type.trim()) newErrors.employment_type = "Employment type is required";
//     // if (!newPost.salary_range.trim()) newErrors.salary_range = "Salary range is required";
//     // if (!newPost.application_deadline) newErrors.application_deadline = "Application deadline is required";
//     // if (!newPost.quiz_date) newErrors.quiz_date = "Quiz date is required";
//     // if (!newPost.quiz_duration) newErrors.quiz_duration = "Quiz duration is required";

//   //   setErrors(newErrors);
//   //   return Object.keys(newErrors).length === 0;
//   // };

//   const handlePostSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     // if (!validateForm()) {
//     //   return;
//     // }

//     try {
//       const userTimeZone: timezoneAware_Type = timeZoneinfo();
//       const token = Cookies.get("token");
      
//       if (!token) {
//         throw new Error("Authentication token not found");
//       }

//       const newPostData: postjobDataCreate_type_2 = {
//         ...newPost,
//         skills_required: newPost.skills_required.split(",").map(item => item.trim()).filter(item => item)
//       };
      
//       console.log(newPostData)
//       // const response = await sendjobpostdata(token, newPostData, userTimeZone.timezone, userTimeZone.timezoneAwareTimeObj);
//       const response  = await sendjobpostdata(token, newPostData , userTimeZone.timezone);

//       setNewPost({
//         title: "",
//         description: "",
//         location: "",
//         skills_required: '',
//         experience_needed: "",
//         employment_type: "",
//         salary_range: "",
//         application_deadline: "",
//         quiz_date: "",
//         quiz_duration: 0,
//       });
      
//       setIsModalOpen(false);
//     } catch (error) {
//       console.error("Error submitting post:", error);
//       alert("Failed to create post. Please try again.");
//     }
//   };

//   return (
//     <>
//       <div className="mb-4">
//         <button
//           onClick={() => setIsModalOpen(true)}
//           className="w-full bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 transition-colors"
//         >
//           Create Job Post
//         </button>
//       </div>

//       {isModalOpen && (
//         <div className="h-[90%] fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="w-full max-w-2xl p-8 bg-gray-900 rounded-lg shadow-lg relative">
//             <button
//               onClick={() => setIsModalOpen(false)}
//               className="absolute top-4 right-4 text-gray-400 hover:text-white"
//             >
//               ✕
//             </button>
            
//             <h2 className="text-3xl font-extrabold text-center text-white mb-6">
//               Create Job Post
//             </h2>

//             <form onSubmit={handlePostSubmit} className="space-y-4">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <Label htmlFor="title" className="text-white">Title</Label>
//                   <Input
//                     id="title"
//                     name="title"
//                     value={newPost.title}
//                     onChange={handleInputChange}
//                     className="bg-gray-800 text-white"
//                     // error={errors.title}
//                   />
//                   {/* {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>} */}
//                 </div>

//                 <div>
//                   <Label htmlFor="location" className="text-white">Location</Label>
//                   <Input
//                     id="location"
//                     name="location"
//                     value={newPost.location}
//                     onChange={handleInputChange}
//                     className="bg-gray-800 text-white"
//                   />
//                   {/* {errors.location && <p className="text-red-500 text-sm">{errors.location}</p>} */}
//                 </div>

//                 <div>
//                   <Label htmlFor="employment_type" className="text-white">Employment Type</Label>
//                   <select
//                     id="employment_type"
//                     name="employment_type"
//                     value={newPost.employment_type}
//                     onChange={handleInputChange}
//                     className="w-full bg-gray-800 text-white rounded-md border border-gray-600"
//                   >
//                     <option value="">Select Type</option>
//                     <option value="full-time">Full Time</option>
//                     <option value="part-time">Part Time</option>
//                     <option value="contract">Contract</option>
//                   </select>
//                 </div>

//                 <div>
//                   <Label htmlFor="salary_range" className="text-white">Salary Range</Label>
//                   <Input
//                     id="salary_range"
//                     name="salary_range"
//                     value={newPost.salary_range}
//                     onChange={handleInputChange}
//                     className="bg-gray-800 text-white"
//                   />
//                 </div>

//                 <div className="col-span-2">
//                   <Label htmlFor="skills_required" className="text-white">Required Skills (comma-separated)</Label>
//                   <Input
//                     id="skills_required"
//                     name="skills_required"
//                     value={newPost.skills_required}
//                     onChange={handleInputChange}
//                     className="bg-gray-800 text-white"
//                     placeholder="e.g. JavaScript, React, Node.js"
//                   />
//                 </div>

//                 <div className="col-span-2">
//                   <Label htmlFor="description" className="text-white">Description</Label>
//                   <textarea
//                     id="description"
//                     name="description"
//                     value={newPost.description}
//                     onChange={handleInputChange}
//                     className="w-full bg-gray-800 text-white rounded-md border border-gray-600 h-32"
//                   />
//                 </div>

//                 <div>
//                   <Label htmlFor="application_deadline" className="text-white">Application Deadline</Label>
//                   <Input
//                     type="datetime-local"
//                     id="application_deadline"
//                     name="application_deadline"
//                     value={newPost.application_deadline}
//                     onChange={handleInputChange}
//                     className="bg-gray-800 text-white"
//                   />
//                 </div>

//                 <div>
//                   <Label htmlFor="quiz_date" className="text-white">Quiz Date</Label>
//                   <Input
//                     type="datetime-local"
//                     id="quiz_date"
//                     name="quiz_date"
//                     value={newPost.quiz_date}
//                     onChange={handleInputChange}
//                     className="bg-gray-800 text-white"
//                   />
//                 </div>

//                 <div>
//                   <Label htmlFor="quiz_duration" className="text-white">Quiz Duration (minutes)</Label>
//                   <Input
//                     type="number"
//                     id="quiz_duration"
//                     name="quiz_duration"

//                     value={newPost.quiz_duration}
//                     onChange={handleInputChange}
//                     className="bg-gray-800 text-white"
//                     min="0"
//                   />
//                 </div>
//               </div>

//               <div className="flex justify-end space-x-4 mt-6">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//                 >
//                   Create Post
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default UserFeed;


// "use client";
// // components/UserFeed.jsx

// import React, { useState } from "react";
// import { timezoneAware_Type, timeZoneinfo } from "./gettimezone";
// import { sendpostdata } from "./sendpostdata";
// import Cookies from "js-cookie";
// import { int, str } from "@/app/store/slices/slice";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";


// export type  postjobDataCreate_type={
//   title: str
//   description: str
//   location: str
//   skills_required: str
//   experience_needed: str
//   employment_type: str
//   salary_range: str 
//   application_deadline: str 
//   quiz_date: str 
//   quiz_duration: int 
// } 
// export type  postjobDataCreate_type_2={
//   title: str
//   description: str
//   location: str
//   skills_required: str[]
//   experience_needed: str
//   employment_type: str
//   salary_range: str 
//   application_deadline: str 
//   quiz_date: str 
//   quiz_duration: int 
// } 

// const UserFeed = () => {
//   const [timeZone, setTimeZone] = useState<string | null>(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [newPost, setNewPost] = useState<postjobDataCreate_type>({
//     title: "",
//     description: "",
//     location: "",
//     skills_required: '',
//     experience_needed: "",
//     employment_type: "",
//     salary_range: "",
//     application_deadline: "",
//     quiz_date: "",
//     quiz_duration: 0,
//   });

//   // Handle file upload
//   const now = new Date();
//   const isoString = now.toISOString();
//   console.log(isoString);
//   const handleFileChange = (e: any) => {
//     setNewPost({ ...newPost, [e.target.name]: e.target.value });
//   };

//   // image: URL.createObjectURL(newPost.file),
//   // console.log(newPost);
//   // Handle form submission
//   const handlePostSubmit = async (e: any) => {
//     e.preventDefault();
//     let userTimeZone:timezoneAware_Type = timeZoneinfo();

//     if (newPost.title && newPost.description && newPost.location && newPost.skills_required && newPost.application_deadline && newPost.quiz_date ) {
//       // let { name }: { name: string } = newPost.file;
      
//       const newPostData:postjobDataCreate_type_2 = {
//         ...newPost,skills_required:newPost.skills_required.split(",").map(item=>item.trim()).filter(item=>item)
//       };
//        const token = Cookies.get("token")!;
//       // const response = await sendpostdata(token , newPostData, userTimeZone.timezone,userTimeZone.timezoneAwareTimeObj);
//       // console.log(response);
//       setNewPost({ 
//         title: "",
//         description: "",
//         location: "",
//         skills_required: '',
//         experience_needed: "",
//         employment_type: "",
//         salary_range: "",
//         application_deadline: "",
//         quiz_date: "",
//         quiz_duration: 0,
//        });
//       setIsModalOpen(false);
//     } else {
//       alert("Please provide a description and upload a file.");
//     }
//   };

//   return (
//     <>
//       {/* Create Post Button */}
//       <div className="mb-4">
//         <button
//           onClick={() => setIsModalOpen(true)}
//           className="w-full bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600"
//         >
//           Create Post
//         </button>
//       </div>

//       {/* Modal for Creating Post */}
//       {isModalOpen && (
//         <div className="min-h-screen bg-gradient-to-r from-blue-900 via-purple-800 to-purple-900 flex items-center justify-center">
//         <div className="w-full max-w-md p-8 bg-gray-900 rounded-lg shadow-lg">
//           <h2 className="text-3xl font-extrabold text-center text-white mb-6">
//             Upload Certifications
//           </h2>
//           <form onSubmit={handlePostSubmit}>
//             <div className="mb-4">
//               <Label
//                 htmlFor="file-upload"
//                 className="block text-sm font-medium text-white"
//               >
//                 Tittle
//               </Label>
//               <Input
//                 id="file-upload"
//                 type="text"
//                 name="title"
                
//                 onChange={handleFileChange}
//                 className="mt-1 block w-full text-white border border-gray-600 bg-gray-800 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//               />
//             </div>
//             <div className="mb-4">
//               <Label
//                 htmlFor="file-upload"
//                 className="block text-sm font-medium text-white"
//               >
//                 desc
//               </Label>
//               <Input
//                 id="file-upload"
//                 type="text"
//                 name="description"
                
//                 onChange={handleFileChange}
//                 className="mt-1 block w-full text-white border border-gray-600 bg-gray-800 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//               />
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 px-4 rounded-md"
//             >
//               submit
//             </button>
            
//           </form>
//         </div>
//       </div>
        
//         // <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//         //   <div className="bg-white p-6 rounded-lg shadow-lg w-96">
//         //     <h2 className="text-xl font-bold mb-4">Create a Post</h2>
//         //     <form onSubmit={handlePostSubmit}>
//         //       <div className="mb-4">
//         //         <label className="block text-gray-700 font-semibold mb-2">
//         //           Description
//         //         </label>
//         //         <textarea
//         //           value={newPost.description}
//         //           onChange={(e) =>
//         //             setNewPost({ ...newPost, description: e.target.value })
//         //           }
//         //           className="w-full px-4 py-2 border text-black rounded"
//         //           placeholder="Write something..."
//         //           required
//         //         ></textarea>
//         //       </div>
//         //       <div className="mb-4">
//         //         <label className="block text-gray-700 font-semibold mb-2">
//         //           Upload Image (PNG, JPG, JPEG)
//         //         </label>
//         //         <input
//         //           type="file"
//         //           accept="image/png, image/jpeg, image/jpg"
//         //           onChange={handleFileChange}
//         //           className="w-full text-black  px-4 py-2 border rounded"
//         //           required
//         //         />
//         //       </div>
//         //       <div className="flex justify-end space-x-4">
//         //         <button
//         //           type="button"
//         //           onClick={() => setIsModalOpen(false)}
//         //           className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
//         //         >
//         //           Cancel
//         //         </button>
//         //         <button
//         //           type="submit"
//         //           className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//         //         >
//         //           Post
//         //         </button>
//         //       </div>
//         //     </form>
//         //   </div>
//         // </div>

//       )}
//     </>
//   );
// };

// export default UserFeed;


// // const CreateButton = () => {
// //   return (
// //     <button className="w-full bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600">
// //       Create Post
// //     </button>
// //   );
// // };
// // export default CreateButton;
