"use client";

import { useState, useEffect } from "react";

const QuizPage = ({ quizStartTimeString, timeLimitString }) => {
  const [isQuizAvailable, setIsQuizAvailable] = useState(false);
  const [isQuizExpired, setIsQuizExpired] = useState(false);

  // Function to parse the time limit (e.g., "1 hour 20 minutes")
  const parseTimeLimit = (timeLimitString) => {
    const timeParts = timeLimitString.split(" "); // Split by space

    let hours = 0;
    let minutes = 0;

    // Check for hours
    if (timeParts.includes("hour") || timeParts.includes("hours")) {
      hours = parseInt(timeParts[0], 10); // e.g., "1" from "1 hour"
    }

    // Check for minutes
    if (timeParts.includes("minute") || timeParts.includes("minutes")) {
      minutes = parseInt(timeParts[timeParts.length - 2], 10); // e.g., "20" from "20 minutes"
    }

    return { hours, minutes };
  };

  useEffect(() => {
    // Assuming quizStartTimeString is in "10:00 AM" format

    const currentDate = new Date();

    // Parse the quiz start time (e.g., "10:00 AM")
    const startDate = new Date(currentDate.toDateString()); // Start from today's date at midnight
    // console.log(typeof startDate)
    const [time, period] = quizStartTimeString.split(" "); // Splitting "10:00" and "AM"
    const [hour, minute] = time.split(":").map((num) => parseInt(num, 10));

    // // Convert 12-hour format to 24-hour format
    let quizHour = hour;
    if (period === "PM" && quizHour < 12) quizHour += 12;
    if (period === "AM" && quizHour === 12) quizHour = 0;

    // // Set the quiz start time
    startDate.setHours(quizHour);
    startDate.setMinutes(minute);
    startDate.setSeconds(0); // Ensure no seconds

    // console.log("idk",typeof startDate)

    // // Parse the time limit (e.g., "1 hour 20 minutes")
    const { hours, minutes } = parseTimeLimit(timeLimitString);

    console.log(hours, minutes);

    // // Calculate quiz end time by adding hours and minutes to start time
    const endDate = new Date(startDate);
    console.log("emd", endDate);
    endDate.setHours(startDate.getHours() + hours); // Add hours
    endDate.setMinutes(startDate.getMinutes() + minutes); // Add minutes

    console.log(endDate);

    // // Check if the current time is between start and end time
    const currentTime = new Date();

    if (currentTime >= startDate && currentTime <= endDate) {
        // setIsQuizAvailable(true); // Quiz is available
      // console.log("what is ");
    } else if (currentTime > endDate) {
        // setIsQuizExpired(true); // Quiz has expired
      // console.log("this ");
    }

    //   }, [quizStartTimeString, timeLimitString]);
  }, []);
  // , [quizStartTimeString, timeLimitString]);

  return (
    <>hjhn</>
    // <div className="flex justify-center items-center min-h-screen bg-gray-100">
    //   <div className="bg-white p-8 rounded-lg shadow-lg w-96">
    //     <h1 className="text-2xl font-bold text-center mb-6">Quiz Time</h1>

    //     {/* Conditional Rendering */}
    //     {isQuizAvailable ? (
    //       <div>
    //         <p className="text-lg text-green-600 mb-4">The quiz is available now!</p>
    //         <button className="w-full text-white bg-blue-500 hover:bg-blue-600 p-2 rounded-lg">
    //           Start Quiz
    //         </button>
    //       </div>
    //     ) : isQuizExpired ? (
    //       <div>
    //         <p className="text-lg text-red-600 mb-4">Sorry, the quiz time has expired.</p>
    //       </div>
    //     ) : (
    //       <div>
    //         <p className="text-lg text-yellow-600 mb-4">
    //           The quiz will be available soon at {startDate.toLocaleTimeString()}.
    //         </p>
    //       </div>
    //     )}
    //   </div>
    // </div>
  );
};

export default QuizPage;
