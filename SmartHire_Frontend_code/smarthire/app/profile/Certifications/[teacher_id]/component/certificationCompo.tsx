"use client";
import { useState, ChangeEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { int } from "@/app/store/slices/slice";
import { sendCertofications } from "./sendcertifications";

export default function CertificationsComp({
  teacher_id,
}: {
  teacher_id: int;
}) {
  const { push } = useRouter();
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles((prefiles) => [
        ...prefiles,
        ...Array.from(e.target.files ?? []),
      ]);
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (files.length > 0) {
      const data = await sendCertofications(files, teacher_id);
      if (typeof data === "string") {
        console.log(`There was an eror sir please  try again  ||  eror is ${data}`);
      } else {
        push(`/profile/profilepick/${teacher_id}`)
      }
    } else {
      push(`/profile/profilepick/${teacher_id}`);
    }
    // Process the files as needed
    console.log("Uploaded files:", files);
  };
  console.log("files", files);
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 via-purple-800 to-purple-900 flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-gray-900 rounded-lg shadow-lg">
        <h2 className="text-3xl font-extrabold text-center text-white mb-6">
          Upload Certifications
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <Label
              htmlFor="file-upload"
              className="block text-sm font-medium text-white"
            >
              Select Files
            </Label>
            <Input
              id="file-upload"
              type="file"
              multiple
              onChange={handleFileChange}
              className="mt-1 block w-full text-white border border-gray-600 bg-gray-800 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 px-4 rounded-md"
          >
            Upload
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
}
