"use client";
import { useState } from "react";
import { sendskillData } from "../component/sendskilldata";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/app/store/hooks";
import { setSkillset } from "@/app/store/slices/slice";

export default function SkillSetupComponent({
  teacher_id,
}: {
  teacher_id: number;
}) {
  const dispatch = useAppDispatch();
  const { push } = useRouter();
  const [skills, setSkills] = useState("");
  const handleChange = (e: any) => {
    setSkills(e.target.value);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    // Process the skills data as needed
    if (skills) {
      const skillsArray: string[] = skills
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill);
      // console.log("Submitted skills:", skills);
      if (skillsArray.length > 0) {
        try {
          const  skillsSet: { id: number; name: string }[] |string = await sendskillData(
            skillsArray,
            teacher_id
          );
          if (typeof skillsSet ==='string'){
             console.log("sorry sir there is an error plz try again ",skillsSet)
          }
          else if (skillsSet[0].id) {
            dispatch(setSkillset({skillsSet}))
            push(`/profile/Education/${teacher_id}`);
          }
        } catch (error) {
          console.error("Error:", (error as { message: string }).message);
        }
      } else {
        push(`/profile/Education/${teacher_id}`);
      }
    } else {
      push(`/profile/Education/${teacher_id}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 via-purple-800 to-purple-900 flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-gray-900 rounded-lg shadow-lg">
        <h2 className="text-3xl font-extrabold text-center text-white mb-6">
          Skill
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="skills"
              className="block text-large font-bold  text-gray-200"
            >
              Skills
            </label>
            <input
              type="text"
              id="skills"
              placeholder="Type skills, separated by commas"
              value={skills}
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
            No, Skills
          </button>
        </form>
      </div>
    </div>
  );
}
