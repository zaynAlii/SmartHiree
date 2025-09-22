"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

const QuizPage = () => {
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [showAlert, setShowAlert] = useState(false);

  // Enable full-screen mode
  const enableFullScreen = () => {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      elem.mozRequestFullScreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  };

  // Monitor tab switching
  useEffect(() => {
    const handleVisibilityChange = () => {
      enableFullScreen();
      if (document.visibilityState === "hidden") {
        setTabSwitchCount((prev) => prev + 1);
        setShowAlert(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Disable right-click, shortcuts, and Esc key
  useEffect(() => {
    const disableRightClick = (event: MouseEvent) => event.preventDefault();
    const disableShortcuts = (event: KeyboardEvent) => {
      if (
        event.ctrlKey ||
        event.key === "Tab" ||
        event.key === "F5" ||
        (event.key === "r" && event.ctrlKey) ||
        (event.key === "R" && event.ctrlKey) ||
        event.key === "Escape" // Disable the Esc key
      ) {
        event.preventDefault();
        alert("Keyboard shortcuts are disabled during the quiz.");
      }
    };

    document.addEventListener("contextmenu", disableRightClick);
    document.addEventListener("keydown", disableShortcuts);

    return () => {
      document.removeEventListener("contextmenu", disableRightClick);
      document.removeEventListener("keydown", disableShortcuts);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center space-y-6 p-6">
      <h1 className="text-3xl font-bold text-gray-800">Quiz</h1>
      <p className="text-gray-600 text-center max-w-lg">
        Please complete the quiz without switching tabs or using keyboard shortcuts.
      </p>

      {/* Quiz Content */}
      <div className="w-full max-w-2xl bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-700">Question 1</h2>
        <p className="text-gray-600">What is the capital of France?</p>
        <div className="mt-4 space-y-2">
          <Button className="w-full bg-blue-600 text-white">Paris</Button>
          <Button className="w-full bg-blue-600 text-white">London</Button>
          <Button className="w-full bg-blue-600 text-white">Berlin</Button>
          <Button className="w-full bg-blue-600 text-white">Madrid</Button>
        </div>
      </div>

      {/* Start Quiz Button */}
      {/* <Button
        onClick={enableFullScreen}
        className="bg-green-600 text-white px-4 py-2 hover:bg-green-700"
      >
        Start Fullscreen Quiz
      </Button> */}

      {/* Alert Dialog for Tab Switch */}
      <AlertDialog open={showAlert} onOpenChange={setShowAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Warning</AlertDialogTitle>
            <p className="text-gray-600">
              You switched tabs. Please focus on the quiz. Switching tabs repeatedly may end the quiz.
            </p>
          </AlertDialogHeader>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default QuizPage;























// import { useEffect } from "react";
// import { Button } from "@/components/ui/button"; // Shadcn UI component
// import { useRouter } from "next/navigation";

// const QuizPage = () => {
//   const router = useRouter();

//   // Function to go full-screen
//   const enterFullScreen = () => {
//     let element = document.documentElement; // Fullscreen the entire page

//     if (element.requestFullscreen) {
//       element.requestFullscreen();
//     } else if (element.mozRequestFullScreen) { // Firefox
//       element.mozRequestFullScreen();
//     } else if (element.webkitRequestFullscreen) { // Chrome/Opera/Safari
//       element.webkitRequestFullscreen();
//     } else if (element.msRequestFullscreen) { // IE/Edge
//       element.msRequestFullscreen();
//     }
//   };

//   // Lock the quiz window and disable browser actions
//   useEffect(() => {
//     // Go full-screen when the page loads
//     enterFullScreen();

//     // Disable right-click (context menu)
//     const preventRightClick = (event: MouseEvent) => {
//       event.preventDefault();
//     };
//     document.addEventListener("contextmenu", preventRightClick);

//     // Disable certain keyboard shortcuts (Ctrl+T, Ctrl+N, F12)
//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (
//         event.ctrlKey ||
//         event.keyCode === 123 ||  // F12 for dev tools
//         event.key === "n" ||      // Ctrl+N (new window)
//         event.key === "t" ||      // Ctrl+T (new tab)
//         event.key === "F5" ||     // Disable F5 (refresh)
//         event.key === "Escape"    // Disable Escape key
//       ) {
//         event.preventDefault();
//       }
//     };
//     document.addEventListener("keydown", handleKeyDown);

//     // Disable browser back/forward navigation
//     window.history.pushState(null, "", window.location.href);
//     window.onpopstate = function () {
//       window.history.pushState(null, "", window.location.href);
//     };

//     return () => {
//       // Cleanup event listeners on component unmount
//       document.removeEventListener("contextmenu", preventRightClick);
//       document.removeEventListener("keydown", handleKeyDown);
//     };
//   }, []);

//   const startQuiz = () => {
//     alert("Quiz Started!");
//     // Your quiz logic here
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-800">
//       <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full text-center">
//         <h1 className="text-3xl font-semibold text-gray-800 mb-4">Welcome to the Quiz!</h1>
//         <p className="text-gray-600 mb-6">You will be locked into this quiz until completion.</p>
        
//         <Button onClick={startQuiz} className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
//           Start Quiz
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default QuizPage;
