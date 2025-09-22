"use client";

import React, { use, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useAppDispatch } from "@/app/store/hooks";
import { useAppSelector } from "@/app/store/hooks";
import { int, setjobFormData, str } from "@/app/store/slices/slice";
import {
  sendBodyDataofjobapplier,
  sendpickofUser,
} from "./component/sendJobDatareq";
const { useRouter } = require("next/navigation");

const CameraPage = () => {
  const userformDataIs = useAppSelector(
    (state) => state.userData_Obj.jobformData
  );
  const dispatch = useAppDispatch();
  const { push } = useRouter();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  // Start Camera
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play();
        setStream(mediaStream);
      }
    } catch (error) {
      console.error("Error accessing the camera:", error);
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  // Capture Photo
  const capturePhoto = () => {
    if (canvasRef.current && videoRef.current) {
      const context = canvasRef.current.getContext("2d");
      if (context) {
        context.drawImage(videoRef.current, 0, 0, 640, 480);
        const dataURL = canvasRef.current.toDataURL("image/png");
        setPhoto(dataURL); // Save the photo
      }
    }
  };

  // Remove Captured Photo
  const removePhoto = () => {
    setPhoto(null);
  };

  // Upload Photo to Backend
  const uploadPhoto = async () => {
    if (!photo) return;

    // Convert Base64 image to File object
    const blob = await fetch(photo).then((res) => res.blob());
    const file = new File([blob], "photo.png", { type: "image/png" });
    // console.log("file", file);

    // dispatch( setjobFormData({ formDataIs:{file} }))

    if (userformDataIs.job_id) {
      const bodyIs = {
        text: userformDataIs.text,
        expereriance: userformDataIs.expereriance,
        resume_url: userformDataIs.resume_url,
      };

      const result: { id: int } | str = await sendBodyDataofjobapplier(
        userformDataIs.job_id,
        bodyIs
      );

      if (typeof result === "string") {
        console.log("Error is", result);
      } else {
        const jobapp_id: int = result.id;
        const result_2: str = await sendpickofUser(jobapp_id, file);
        if (result_2 === "Done") {
          push("/main/jobs/");
        } else {
          console.log("Error is", result_2);
        }
      }
    } else {
      push("/main/jobs/");
    }
  };
  console.log("userformDataIs", userformDataIs);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Take Your Photo</h1>

      {/* Camera Section */}
      <div className="w-full max-w-lg flex flex-col items-center space-y-4">
        {/* Video Stream */}
        {!photo && (
          <div className="relative">
            <video
              ref={videoRef}
              className="w-full bg-black rounded-md shadow-md"
              autoPlay
            ></video>
            {!stream && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75 rounded-md">
                <p className="text-white">Camera is not active</p>
              </div>
            )}
          </div>
        )}

        {/* Buttons */}
        <div className="space-x-4">
          {!stream && (
            <Button
              onClick={startCamera}
              className="bg-green-600 text-white px-4 py-2"
            >
              Start Camera
            </Button>
          )}
          {stream && (
            <Button
              onClick={stopCamera}
              className="bg-red-600 text-white px-4 py-2"
            >
              Stop Camera
            </Button>
          )}
          {stream && (
            <Button
              onClick={capturePhoto}
              className="bg-blue-600 text-white px-4 py-2"
            >
              Capture Photo
            </Button>
          )}
        </div>
      </div>

      {/* Display Captured Photo */}
      {photo && (
        <div className="mt-6 w-full max-w-lg">
          <h2 className="text-lg font-medium text-gray-700 mb-4">
            Captured Photo:
          </h2>
          <div className="relative">
            <img
              src={photo}
              alt="Captured"
              className="w-full rounded-md shadow-md"
            />
            {/* Cross Button to Remove Photo */}
            <button
              onClick={removePhoto}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center"
            >
              ✕
            </button>
          </div>
          <div className="mt-4 space-x-4">
            <Button
              onClick={uploadPhoto}
              className="bg-purple-600 text-white px-4 py-2"
            >
              Upload Photo
            </Button>
          </div>
        </div>
      )}

      {/* Canvas (Hidden for Capturing Photo) */}
      <canvas
        ref={canvasRef}
        className="hidden"
        width="640"
        height="480"
      ></canvas>
    </div>
  );
};

export default CameraPage;

// "use client";

// import React, { useRef, useState } from "react";
// import { Button } from "@/components/ui/button";

// const CameraPage = () => {
//   const videoRef = useRef<HTMLVideoElement | null>(null);
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const [photo, setPhoto] = useState<string | null>(null);
//   const [stream, setStream] = useState<MediaStream | null>(null);

//   // Start Camera
//   const startCamera = async () => {
//     try {
//       const mediaStream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//       });
//       if (videoRef.current) {
//         videoRef.current.srcObject = mediaStream;
//         videoRef.current.play();
//         setStream(mediaStream);
//       }
//     } catch (error) {
//       console.error("Error accessing the camera:", error);
//     }
//   };

//   // Stop Camera
//   const stopCamera = () => {
//     if (stream) {
//       stream.getTracks().forEach((track) => track.stop());
//       setStream(null);
//     }
//     if (videoRef.current) {
//       videoRef.current.srcObject = null;
//     }
//   };

//   // Capture Photo
//   const capturePhoto = () => {
//     if (canvasRef.current && videoRef.current) {
//       const context = canvasRef.current.getContext("2d");
//       if (context) {
//         context.drawImage(videoRef.current, 0, 0, 640, 480);
//         const dataURL = canvasRef.current.toDataURL("image/png");
//         console.log(dataURL);
//         setPhoto(dataURL); // Save the photo
//       }
//     }
//   };

//   // Remove Captured Photo
//   const removePhoto = () => {
//     setPhoto(null);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center space-y-6">
//       <h1 className="text-2xl font-semibold text-gray-800">Take Your Photo</h1>

//       {/* Camera Section */}
//       <div className="w-full max-w-lg flex flex-col items-center space-y-4">
//         {/* Video Stream */}
//         {!photo && (
//           <div className="relative">
//             <video
//               ref={videoRef}
//               className="w-full bg-black rounded-md shadow-md"
//               autoPlay
//             ></video>
//             {!stream && (
//               <div className="absolute inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75 rounded-md">
//                 <p className="text-white">Camera is not active</p>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Buttons */}
//         <div className="space-x-4">
//           {!stream && (
//             <Button
//               onClick={startCamera}
//               className="bg-green-600 text-white px-4 py-2"
//             >
//               Start Camera
//             </Button>
//           )}
//           {stream && (
//             <Button
//               onClick={stopCamera}
//               className="bg-red-600 text-white px-4 py-2"
//             >
//               Stop Camera
//             </Button>
//           )}
//           {stream && (
//             <Button
//               onClick={capturePhoto}
//               className="bg-blue-600 text-white px-4 py-2"
//             >
//               Capture Photo
//             </Button>
//           )}
//         </div>
//       </div>

//       {/* Display Captured Photo */}
//       {photo && (
//         <div className="mt-6 w-full max-w-lg">
//           <h2 className="text-lg font-medium text-gray-700 mb-4">
//             Captured Photo:
//           </h2>
//           <div className="relative">
//             <img
//               src={photo}
//               alt="Captured"
//               className="w-full rounded-md shadow-md"
//             />
//             {/* Cross Button to Remove Photo */}
//             <button
//               onClick={removePhoto}
//               className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center"
//             >
//               ✕
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Canvas (Hidden for Capturing Photo) */}
//       <canvas ref={canvasRef} className="hidden" width="640" height="480"></canvas>
//     </div>
//   );
// };

// export default CameraPage;
