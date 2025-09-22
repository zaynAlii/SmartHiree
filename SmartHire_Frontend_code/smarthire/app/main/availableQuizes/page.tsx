"use client";
import { int, str } from "@/app/store/slices/slice";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { DateTime } from "luxon";
import Cookies from "js-cookie";
import Reload from "./component/reload";

export type quizDataType = {
  username: str;
  job_tittle: str;
  difficulty_level: str;
  id: int;
  job_id: int;
  quiz_title: str;
  quizDate: str;
  time_limit: str;
};

const page = () => {
  const [QuizData, setQuizData] = React.useState<quizDataType[]>([]);
  const [filteredData,setFilteredQuizData]=useState<quizDataType[]>([])
  // const [showQuiz,setShowQuiz]=useState<boolean>(false)
  // const [time,settime]=useState(new Date().toLocaleString(undefined, DateTime.DATETIME_MED))

  const parseTimeLimit = (timeLimitString: str) => {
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
    const Allquizes = async () => {
      const UrlIs = `http://localhost:8007/api/v1/jobposting/getalljobsofuser`;
      const token = Cookies.get("token")
      try {
        const res = await fetch(UrlIs,{
          method: "GET",
          headers: {
            'Authorization': `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        if (!res.ok) {
          const errorData = (await res.json()) as { detail: str };
          throw new Error(
            ` The Error Is ${errorData.detail}`
          );
        } else {
          const listofId: number[] =await res.json()
          // console.log("listofjobids", data)
          if  (listofId.length >0 ){
            console.log("listof ids",listofId)
            const UrlIs_3 = `http://localhost:8008/api/v1/quiz/showquiztouser`;
            const res_3 = await fetch(UrlIs_3,{
              method: "POST",
              headers: {
                // 'Authorization': `Bearer ${token}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ listofjobAppids:listofId }),
            });
            if (!res_3.ok) {
              const errorData = (await res_3.json()) as { detail: str };
              throw new Error(
                ` The Error Is ${errorData.detail}`
              );
            } else {
              // const data_3 =await res_3.json()
              const data_3 = (await res_3.json()) as {
                  difficulty_level: str;
                  id: int;
                  job_id: int;
                  quiz_title: str;
                  quizDate: str;
                  time_limit: str;
                }[];

              console.log("data_3",data_3)   
                
                
                // console.log("data", data);
                // //    const datetimeIs=new Date(data[0].quizDate)
                // //    console.log(datetimeIs)
                // //    const hello=datetimeIs.toLocaleString(undefined, DateTime.DATETIME_MED)
                
                const results = await Promise.all(
                    data_3.map(async (item) => {
                        const UrlIs_2 = `http://localhost:8007/api/v1/jobposting/jobinfo/${item.job_id}`;
                        const res = await fetch(UrlIs_2);
                        if (!res.ok) {
                            const errorData = (await res.json()) as { detail: string };
                            throw new Error(
                                `There is an error in fetching the data from the server. The Error Is ${errorData.detail}`
                              );
                            } else {
                                const data_3 = (await res.json()) as {
                                    title: str;
                                    username: str;
                                  };
                                  const dtimeIs = new Date(item.quizDate);
                            
                                  setQuizData((prev) => [
                                      ...prev,
                                      {
                                          difficulty_level: item.difficulty_level,
                                          id: item.id,
                                          job_id: item.job_id,
                                          quiz_title: item.quiz_title,
                                          username: data_3.username,
                                          job_tittle: data_3.title,
                                          // quizDate:new Date(item.quizDate),
                                          quizDate: dtimeIs.toLocaleString(
                                              undefined,
                                              DateTime.DATETIME_MED
                                            ),
                                            time_limit: item.time_limit,
                                          },
                                        ]);
                                  
                                        // console.log(data_3);
                                        // return data_3;  // Return the result of each job info fetch
                                      }
                                    })
                                  );
                                }
                              } 
        }
      } catch (error) {
        console.log(
          `${
            (error as { message: string }).message
          }`
        );
      }
    };
    Allquizes();
  }, []);

  const getstarttimeandendtime = (
    quizStartTimeString: str,
    timeLimitString: str
  ) => {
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

    // console.log(hours, minutes);

    // // Calculate quiz end time by adding hours and minutes to start time
    const endDate = new Date(startDate);
    console.log("emd", endDate);
    endDate.setHours(startDate.getHours() + hours); // Add hours
    endDate.setMinutes(startDate.getMinutes() + minutes); // Add minutes

    // console.log(endDate);

    // // Check if the current time is between start and end time
    const currentTime = new Date();

    if (currentTime >= startDate && currentTime <= endDate) {
      //   setIsQuizAvailable(true); // Quiz is available
      // setShowQuiz(!false)
      return true;
    } else if (currentTime > endDate) {
      //   setIsQuizExpired(true); // Quiz has expired
      // setShowQuiz(!false)
      return false;
    }
  };
// 
  // console.log("full", QuizData);
  const isBeforeQuizDate = (quizDate: str, time_limit: str) => {
    // console.log("quizDate", quizDate);

    const newdatestr = quizDate.split(",");
    const datemonth = newdatestr[0];
    const year = newdatestr[1];
    const time = newdatestr[2]; // 10:00 pm /Am

    const timeWithspaceIs = time.split(" ");
    // console.log("withoutspacetimeIs", timeWithspaceIs);
    const timeIswithoutspaceIs = timeWithspaceIs
      .filter((item) => item)
      .join(" ");
    // console.log("timeIswithoutspaceIs", timeIswithoutspaceIs);

    const currentDate = new Date();
    const currentIs = currentDate
      .toLocaleString(undefined, DateTime.DATETIME_MED)
      .split(",");
    const currentdatemonth = currentIs[0];
    const currentyear = currentIs[1];
    const currenttime = currentIs[2];
    // console.log(time)

    if (
      datemonth === currentdatemonth &&
      year === currentyear &&
      getstarttimeandendtime(timeIswithoutspaceIs, "3 hour 10 minutes")
    ) {
      // setShowQuiz(true)
      console.log("in true")
      return true;
    } else {
      console.log("in false")
      // setShowQuiz(false)
      return false;
    }
  };

  useEffect(() => {
    console.log(QuizData)
    console.log("in useefct filtered")
    const filteredData = QuizData.filter((job) =>
      isBeforeQuizDate(job.quizDate, job.time_limit)
    );
    setFilteredQuizData(filteredData);
  }, [QuizData]);
  
//   setInterval(() => {
//   setFilteredQuizData((prevData) => {
//     const updatedData = prevData.map((job) => {
//       const isAvailable = isBeforeQuizDate(job.quizDate, job.time_limit);
//       return { ...job, isAvailable };
//     });
//     return updatedData;
//   });
// }, 1000);

  

  return (
    
    <>
      <div className="space-y-4 overflow-y-auto h-[70vh] pr-2">
        {/* <Reload/> */}

         {filteredData.length ===0 && 
           <div>  No quiz Available Right Now</div>
         
         }


        {filteredData.length > 0 &&
          filteredData.map((job) => (
            <Card
              key={job.id}
              //   onClick={() => openModal(job)}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-white shadow-md rounded-lg cursor-pointer hover:shadow-lg"
            >
              <CardContent className="flex-1">
                <CardTitle className="text-lg font-semibold text-gray-800">
                  {job.username}
                  {/* <span className="ml-4 text-sm text-gray-500">{`${job.posted_at}`}</span> */}
                </CardTitle>
                {/* <h2>{job.job_tittle}</h2> */}
                <h3> Title :{job.quiz_title}</h3>

                <p className="text-sm text-red-600 mb-2">
                   {"Quiz has been stared"}
                </p>
                <p className="">
                  Time Limit : <span className="text-green-400"> {`${job.time_limit}`} </span>
                </p>
                  {/* {job.description}{" "}
                  <a
                    href="#"
                    className="text-blue-500 font-medium hover:underline"
                  >
                    Read more
                  </a> */}
              </CardContent>
              {/* {isBeforeQuizDate(job.quiz_date) && */}
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-2 sm:gap-4">
                <div className="flex gap-2">
                  <Link href={`/takequiz/${job.id}`}>
                    <Button
                      variant="default"
                      className={cn(
                        " bg-blue-500 text-white hover:bg-blue-600"
                      )}
                    >
                      Take Quiz
                    </Button>
                  </Link>
                  {/* <Button
                  variant="outline"
                  className="border-gray-300 text-gray-700 hover:bg-gray-100"
                >
                  Delete
                </Button> */}
                </div>
              </div>
              {/* } */}
            </Card>
          ))}
      </div>
    </>
  );
};

export default page;
