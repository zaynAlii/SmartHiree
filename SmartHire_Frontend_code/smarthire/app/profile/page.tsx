"use client";
import { useState } from "react";
import { sendProfiledata } from "./component/setupreq";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { profile_type, setprofiledata } from "../store/slices/slice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export type ProfileFormData_type = {
  // username:string;
  email:string;
  bio:string;
  years_of_experience:number;
  subjects_of_interest:string;
  location:string;
  date_of_birth:string;
};

export default function ProfileForm() {
  const {push} = useRouter();
  const dispatch=useAppDispatch()
  const userObjState=useAppSelector(state=>state.userData_Obj)
  const [formData, setFormData] = useState<ProfileFormData_type>({
    // username: "",
    email: "",
    bio: "",
    years_of_experience: 0,
    subjects_of_interest: "",
    location: "",
    date_of_birth: "",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async(e: any) => {
    e.preventDefault();
    const token:string = Cookies.get("token")!;
    // console.log(typeof(formData.date_of_birth) , formData.date_of_birth)
    const result:profile_type=await sendProfiledata(formData,token);
    console.log("from profile =>>>...",result);
    if (result.id){
      dispatch(setprofiledata({profile:result}))
      push(`/profile/skillsetup/${result.id}`)
    }
    else {
        console.log("sorry sir there is an error plz try again ")
    }
  
  };

   console.log("profile" , userObjState.profile)
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg p-8 bg-white rounded-lg shadow-lg"
      >
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
          User Profile
        </h2>
        <div className="space-y-4">
          
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Enter Your Email , (optional)"
            />
          </div>
          <div>
            <label
              htmlFor="bio"
              className="block text-sm font-medium text-gray-700"
            >
              Bio<span className="text-red-500">*</span>
            </label>
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows={3}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="yearsOfExperience"
              className="block text-sm font-medium text-gray-700"
            >
              Teaching Experience
            </label>
            <input
              type="number"
              id="yearsOfExperience"
              name="years_of_experience"
              value={formData.years_of_experience}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="subjectsOfInterest"
              className="block text-sm font-medium text-gray-700"
            >
              Subjects of Interest
            </label>
            <input
              type="text"
              id="subjectsOfInterest"
              name="subjects_of_interest"
              value={formData.subjects_of_interest}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="location"
              className="block text-sm font-medium text-gray-700"
            >
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="dateOfBirth"
              className="block text-sm font-medium text-gray-700"
            >
              Date of Birth
            </label>
            <input
              type="date"
              id="dateOfBirth"
              name="date_of_birth"
              value={formData.date_of_birth}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>
          <div className="flex justify-center">
            <button
              type="submit"
              className="mt-4 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
            >
              Save Profile
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
