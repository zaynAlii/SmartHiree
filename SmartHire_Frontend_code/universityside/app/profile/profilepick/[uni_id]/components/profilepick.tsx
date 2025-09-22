"use client";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { int, str } from "@/app/store/slices/slice";
// import { SendProfilePick } from "./sendprofilepickreq";
import { sendREqPICK } from "./sendprofilereq";

export default function ProfilePictureUpload({uni_id}: {  uni_id: int}) {
  const [selectedFile, setSelectedFile] = useState<FileWithPreview | null>(
    null
  );
  const [preview, setPreview] = useState<string | null>(null);
  const { push } = useRouter();
  interface FileWithPreview extends File {
    preview: string;
  }

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0] as FileWithPreview;
    file.preview = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreview(file.preview);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png"],
    },
    multiple: false,
  });
  const HandleSubmit = async () => {
    
    if (selectedFile) {
        
        
          const data:{imageIs:str} |str = await sendREqPICK(uni_id,selectedFile );
      if (typeof data === "string") {
          console.error("Error uploading profile picture:", data);
    } 
    else {
        console.log("Profile picture uploaded successfully:", data.imageIs);
        setPreview(`http://localhost:8004/${data.imageIs}`)
        push("/main/Dashboard");
      }
    // } else {
    //   console.error("No file selected");
    }
  };

  const skip = ()=>{
    push("/main/Dashboard");
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 via-purple-800 to-purple-900 flex items-center justify-center">
      <div className="max-w-md mx-auto p-6  bg-gradient-to-r from-blue-900 via-purple-800 to-purple-900 rounded-lg shadow-lg">
        {/* //   <div className="min-h-screen bg-gradient-to-r from-blue-900 via-purple-800 to-purple-900 flex items-center justify-center"> */}
        <Label
          htmlFor="profile-picture"
          className="block text-lg font-medium text-white mb-4 text-center"
        >
          Upload Profile Picture
        </Label>
        <div className="flex justify-center mb-4">
          <Avatar className="w-24 h-24">
            {preview ? (
              <AvatarImage src={preview} alt="Profile Picture" />
            ) : (
              <AvatarFallback>PP</AvatarFallback>
            )}
          </Avatar>
        </div>
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors duration-300 ${
            isDragActive ? "border-white" : "border-gray-300"
          }`}
        >
          <input {...getInputProps()} id="profile-picture" className="hidden" />
          {isDragActive ? (
            <p className="text-white">Drop the image here...</p>
          ) : (
            <p className="text-white">
              Drag & drop an image here, or{" "}
              <span className="text-blue-200 underline">browse</span>
            </p>
          )}
        </div>
        <Button
          onClick={HandleSubmit}
          className="mt-6 w-full bg-white text-gray-800 hover:bg-gray-100"
        >
          Upload
        </Button>
        <Button
          onClick={skip}
          className="mt-3  w-full bg-white text-gray-800 hover:bg-gray-100"
        >
         Skips
        </Button>
        {/* <Button className="mt-6 w-full bg-white text-gray-800 hover:bg-gray-100">
        Upload
      </Button> */}
      </div>
    </div>
  );
}

// import { useCallback } from 'react';
// import { useDropzone } from 'react-dropzone';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Button } from '@/components/ui/button';
// import { DropzoneOptions, DropzoneState } from 'react-dropzone';

// export default function ProfilePictureUpload() {

// const onDrop = useCallback((acceptedFiles: File[]) => {
//     const files = acceptedFiles.map(file => ({
//         path: file.name,
//         name: file.name,
//         size: file.size,
//         type: file.type,
//     }));
//     // Handle file upload logic here
//     console.log(files);
// }, []);

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: {
//       'image/*': ['.jpeg', '.jpg', '.png'],
//     },
//     multiple: false,
//   });

//   return (
//     <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow-md">
//       <Label htmlFor="profile-picture" className="block text-lg font-medium text-gray-700 mb-2">
//         Upload Profile Picture
//       </Label>
//       <div
//         {...getRootProps()}
//         className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer ${
//           isDragActive ? 'border-blue-500' : 'border-gray-300'
//         }`}
//       >
//         <input {...getInputProps()} id="profile-picture" className="hidden" />
//         {isDragActive ? (
//           <p className="text-blue-500">Drop the files here...</p>
//         ) : (
//           <p className="text-gray-500">
//             Drag & drop an image here, or{' '}
//             <span className="text-blue-500 underline">browse</span>
//           </p>
//         )}
//       </div>
//       <Button className="mt-4 w-full">Upload</Button>
//     </div>
//   );
// }
