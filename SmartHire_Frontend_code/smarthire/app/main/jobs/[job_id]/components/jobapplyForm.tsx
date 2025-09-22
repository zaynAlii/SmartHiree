"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { setjobFormData, str } from "@/app/store/slices/slice";
import { useAppSelector } from "@/app/store/hooks";
import { useAppDispatch } from "@/app/store/hooks";



const ApplyPage = ({job_id}:{job_id:str}) => {
  const dispatch=useAppDispatch()
  const jobfromDataIs=useAppSelector(state=>state.userData_Obj.jobformData)
//   console.log(jobfromDataIs)
  const [formData, setFormData] = useState({
    text: "",
    resume_url: "",
    expereriance: "",
  });
  const [error, setError] = useState("");
  const router = useRouter();

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate inputs
    if (!formData.text || !formData.expereriance) {
      setError("All fields are required!");
      return;
    }
    
    dispatch(setjobFormData({formDataIs:{job_id, text:formData.text , resume_url:"" ,expereriance:formData.expereriance }}))
    // Submit logic here (API call or state update)
    // console.log("Form Submitted:", formData);

    // Redirect to success page (e.g., confirmation)
    router.push("/main/jobs/camera"); // Replace with your success page route
  };
  console.log(jobfromDataIs)
  return (
    <div className="p-6 min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="w-full max-w-lg bg-white shadow-lg rounded-lg p-6 space-y-6">
        <h1 className="text-2xl font-semibold text-gray-800 text-center">
          Apply for the Job
        </h1>
        <p className="text-gray-600 text-center">
          Please fill out the information below to apply.
        </p>

        {error && (
          <p className="text-red-600 text-sm font-medium text-center">{error}</p>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Why are you interested? */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Why are you interested in this job?
            </label>
            <Textarea
              placeholder="Explain your interest in this job"
              className="w-full border-gray-300 focus:ring-2 focus:ring-blue-600"
              value={formData.text}
              onChange={(e) =>
                setFormData({ ...formData, text: e.target.value })
              }
              required
            />
          </div>

          {/* Resume URL */}
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Resume URL
            </label>
            <Input
            //   type="url"
              placeholder="Enter your resume URL"
              className="w-full border-gray-300 focus:ring-2 focus:ring-blue-600"
              value={formData.resume_url}
              onChange={(e) =>
                setFormData({ ...formData, resume_url: e.target.value })
              }
            //   required
            />
          </div> */}

          {/* Experience */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Experience
            </label>
            <Input
              type="text"
              placeholder="Describe your experience"
              className="w-full border-gray-300 focus:ring-2 focus:ring-blue-600"
              value={formData.expereriance}
              onChange={(e) =>
                setFormData({ ...formData, expereriance: e.target.value })
              }
              required
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <Button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700"
            >
              Submit Application
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplyPage;
