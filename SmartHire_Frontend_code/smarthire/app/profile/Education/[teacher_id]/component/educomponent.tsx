"use client";
import React, { useState, useEffect } from "react";
import { Education_type, str } from "@/app/store/slices/slice";
import { int } from "@/app/store/slices/slice";
import { useAppDispatch } from "@/app/store/hooks";
import { useRouter } from "next/navigation";
import { sendEduData } from "./sendedureq";
const Educomponent = ({ teacher_id }: { teacher_id: int }) => {
  const [edu, setedu] = useState<Education_type>({
    university: "",
    degree: "",
    graduation_year: 0,
  });
  const dispatch = useAppDispatch();
  const { push } = useRouter();
  const handleChange = (e: any) => {
    const name = e.target.name;
    const value = e.target.value;

    const trimmedval = typeof value === "string" ? value.trim() : value;
    setedu((predata) => ({ ...predata, [name]: trimmedval }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (
      edu.degree === "" &&
      edu.graduation_year === 0 &&
      edu.university === ""
    ) {
      push(`/profile/Certifications/${teacher_id}`);
    } else {
      const data: (Education_type & { id: int }) | str = await sendEduData(
        edu,
        teacher_id
      );
      if (typeof data === "string") {
        console.log("sorry sir there is an error plz try again ", data);
      } else {
        const objKeys = Object.keys(data);
        if (objKeys.length > 0) {
          push(`/profile/Certifications/${teacher_id}`);
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 via-purple-800 to-purple-900 flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-gray-900 rounded-lg shadow-lg">
        <h2 className="text-3xl font-extrabold text-center text-white mb-6">
          Education info
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="university"
              className="block text-large font-bold  text-gray-200"
            >
              University
            </label>
            <input
              type="text"
              id="university"
              name="university"
              placeholder="University name "
              value={edu.university}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-600 bg-gray-800 text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="degree"
              className="block text-large font-bold  text-gray-200"
            >
              Degree
            </label>
            <input
              type="text"
              id="degree"
              name="degree"
              placeholder="e.g --- BSSE  BSCS  ICOM  B.TECH ---"
              value={edu.degree}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-600 bg-gray-800 text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="graduation_year"
              className="block text-large font-bold  text-gray-200"
            >
              Graduation year
            </label>
            <input
              type="text"
              id="graduation_year"
              name="graduation_year"
              placeholder="Graduation year  when you graduated"
              value={edu.graduation_year}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-600 bg-gray-800 text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 px-4 rounded-md"
          >
            Next
          </button>
          <button
            type="submit"
            className="w-full mt-3 bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 px-4 rounded-md"
          >
            skip
          </button>
        </form>
      </div>
    </div>
  );
};

export default Educomponent;
