"use client";
// components/UserFeed.jsx

import React, { useState } from "react";
// import { timezoneAware_Type, timeZoneinfo } from "./gettimezone";
import { sendpostdata } from "./sendpostdata";
import Cookies from "js-cookie";
import { timezoneAware_Type,timeZoneinfo } from "./gettimezone";

const UserFeed = () => {
  const [timeZone, setTimeZone] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPost, setNewPost] = useState({
    description: "",
    file: null,
  });

  // Handle file upload
  const now = new Date();
  const isoString = now.toISOString();
  console.log(isoString);
  const handleFileChange = (e: any) => {
    setNewPost({ ...newPost, file: e.target.files[0] });
  };

  // image: URL.createObjectURL(newPost.file),
  // console.log(newPost);
  // Handle form submission
  const handlePostSubmit = async (e: any) => {
    e.preventDefault();
    let userTimeZone:timezoneAware_Type = timeZoneinfo();

    if (newPost.description && newPost.file) {
      // let { name }: { name: string } = newPost.file;
      const newPostData = {
        content: newPost.description,
        fale: newPost.file,
      };
       const token = Cookies.get("token")!;
      const response = await sendpostdata(token , newPostData, userTimeZone.timezone,userTimeZone.timezoneAwareTimeObj);
      console.log(response);
      setNewPost({ description: "", file: null });
      setIsModalOpen(false);
    } else {
      alert("Please provide a description and upload a file.");
    }
  };

  return (
    <>
      {/* Create Post Button */}
      <div className="mb-4">
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-auto bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600"
        >
          Create Post
        </button>
      </div>

      {/* Modal for Creating Post */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Create a Post</h2>
            <form onSubmit={handlePostSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                  Description
                </label>
                <textarea
                  value={newPost.description}
                  onChange={(e) =>
                    setNewPost({ ...newPost, description: e.target.value })
                  }
                  className="w-full px-4 py-2 border text-black rounded"
                  placeholder="Write something..."
                  required
                ></textarea>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                  Upload Image (PNG, JPG, JPEG)
                </label>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={handleFileChange}
                  className="w-full text-black  px-4 py-2 border rounded"
                  required
                />
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Post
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

// const CreateButton = () => {
//   return (
//     <button className="w-full bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600">
//       Create Post
//     </button>
//   );
// };
// export default CreateButton;
