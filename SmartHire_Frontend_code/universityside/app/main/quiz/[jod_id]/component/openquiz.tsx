"use client";

import React, { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppDispatch } from "@/app/store/hooks";
import { useAppSelector } from "@/app/store/hooks";
import Link from "next/link";
import { int, setQuizData, str } from "@/app/store/slices/slice";
import { ExexuteQUIZ } from "./sendquizbasereq";
export type quizSettingDataIs_type = {
  quiz_id: number;
  instructions: string;
  time_limit: number;
  start_time: string;
  end_time: string;
  quiz_key: string;
};
const QuizDetails = ({ job_id }: { job_id: int }) => {
  const [isQuizexe, setIsQuizexe] = React.useState(false);
  // const [issettingsopen, setIsQuizsettings] = React.useState<boolean>(false);
  const quiz = useAppSelector((state) => state.userData_Obj.quiz.quizBase);
  const dispatch = useAppDispatch();
  // const handleOpenQuizsetttings = () => {
  //   setIsQuizsettings(true);
  // };
  const [quizsetings, setQuiz] = React.useState<quizSettingDataIs_type>({
    quiz_id: 0,
    instructions: "",
    time_limit: 0,
    start_time: "",
    end_time: "",
    quiz_key: "",

  });
  // const [quizu, setQuiz] = useState({
  //   quiz_id: 0, // Assuming quizData contains the initial quiz data
  //   instructions: ,
  //   time_limit: quizData.time_limit,
  //   start_time: new Date(quizData.start_time),
  //   end_time: new Date(quizData.end_time),
  //   quiz_key: quizData.quiz_key
  // });
  useEffect(() => {
    const fetchQuizData = async () => {
      const urlIS = `http://localhost:8008/api/v1/quiz/allbyjobid/?job_id=${job_id}`;
      const response = await fetch(urlIS);
      if (!response.ok) {
        const result = (await response.json()) as { detail: string };
        console.log(result.detail || "Failed to fetch quiz data");
      } else {
        const result = await response.json();
        dispatch(setQuizData({ quizBase: result }));
        // console.log("inopen qioz",result)
        // return result
      }
    };

    fetchQuizData();
    // .then((data)=>{
    // })
    // .catch((error)=>{
    // console.log(error)
    // })
  }, []);
  // const handleInputChange = (e) => {
  //   const { name, value } = e.target;
  //   setQuiz((prevQuiz) => ({
  //     ...prevQuiz,
  //     [name]: value
  //   }));
  // };

  // Handler for time inputs (start_time and end_time)
  // const handleTimeChange = (e:any, fieldName:any) => {
  //   const [hours, minutes] = e.target.value.split(":");
  //   console.log(hours , minutes)
  //   const updatedTime = new Date(quizsetings[fieldName]);
  //   console.log(updatedTime)
  //   updatedTime.setHours(Number(hours), Number(minutes));
  //   console.log("again",updatedTime)
  //   setQuiz((prevQuiz) => ({
  //     ...prevQuiz,
  //     [fieldName]: updatedTime
  //   }));
  // };

  // const quizSettingsCreation=async (e:any)=>{
  //     console.log(quizsetings)
  // }

  const set_Is_Execute = async (id: int) => {
    const result: { success: str } | str = await ExexuteQUIZ(id);
    if (typeof result === "string") {
      console.log(
        `There is an error sir please have a look  The Error is ${result}`
      );
    } else {
      if (result.success === "Done") {
        setIsQuizexe(true);
      }
    }
  };

  if (quiz.length === 0) {
    return;
  }

  return (
    <>
      {quiz.length > 0 &&
        quiz.map((quiz: any) => (
          <div className="space-y-4" key={quiz.id}>
            {/* Quiz Details Card */}
            <Card className="shadow-md rounded-lg">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-800">
                  Quiz Title: {quiz.quiz_title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {/* Difficulty Level */}
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Difficulty Level
                  </p>
                  <p className="text-base text-gray-800">
                    {quiz.difficulty_level}
                  </p>
                </div>
                {/* Job ID */}
                <div>
                  <p className="text-sm font-medium text-gray-500">Job ID</p>
                  <p className="text-base text-gray-800">{quiz.job_id}</p>
                </div>
                {/* Open Quiz Button */}
                <Link href={`/main/quiz/openQuiz/${quiz.id}`}>
                  <Button
                    className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700"
                    //   onClick={handleOpenQuiz}
                  >
                    Open Quiz
                  </Button>
                </Link>
                {/* <Button
                  className="bg-gray-600  ml-4 text-white px-4 py-2 hover:bg-gray-500"
                  onClick={handleOpenQuizsetttings}
                >
                  Quiz Settings */}
                {/* </Button> */}
                <Button
                      className="bg-lime-600 ml-4 text-black px-4 py-2 hover:bg-lime-300"
                      onClick={() => { set_Is_Execute(quiz.id)}}
                    >
                        {quiz.is_execute ?"Executed"  : "Execute Quiz" }
                        {isQuizexe  && "Executed"  } 
                    </Button>
              </CardContent>
            </Card>

            {/* Open Quiz Modal */}
          </div>
        ))}
    </>
  );
};

export default QuizDetails;
          //   <Dialog open={issettingsopen} onOpenChange={setIsQuizsettings}>
          //     <DialogContent className="max-w-lg">
          //       <DialogHeader>
          //         <DialogTitle>Edit Quiz Settings</DialogTitle>
          //       </DialogHeader>
          //       <div className="space-y-4">
          //         {/* Hidden input for quiz_id */}
          //         <input
          //           type="hidden"
          //           value={quiz.settings[0] &&  quiz.settings[0].quiz_id}
          //           onChange={(e) => {}}
          //         />

          //         <div>
          //           <label
          //             className="text-gray-700 text-sm"
          //             htmlFor="instructions"
          //           >
          //             <strong>Instructions:</strong>
          //           </label>
          //           <input
          //             id="instructions"
          //             name="instructions"
          //             type="text"
          //             value={ quiz.settings[0] && quiz.settings[0].instructions}
          //             onChange={handleInputChange}
          //             className="w-full p-2 border border-gray-300 rounded"
          //           />
          //         </div>

          //         <div>
          //           <label
          //             className="text-gray-700 text-sm"
          //             htmlFor="time_limit"
          //           >
          //             <strong>Time Limit (minutes):</strong>
          //           </label>
          //           <input
          //             id="time_limit"
          //             name="time_limit"
          //             type="number"
          //             value={ quiz.settings[0] && quiz.settings[0].time_limit}
          //             onChange={handleInputChange}
          //             className="w-full p-2 border border-gray-300 rounded"
          //           />
          //         </div>

          //         <div>
          //           <label
          //             className="text-gray-700 text-sm"
          //             htmlFor="start_time"
          //           >
          //             <strong>Start Time:</strong>
          //           </label>
          //           <input
          //             id="start_time"
          //             name="start_time"
          //             type="time"
          //             value={
          //               quiz.settings[0] &&
          //               quiz.settings[0].start_time
          //                 ? quiz.start_time
          //                     .toLocaleTimeString([], {
          //                       hour: "2-digit",
          //                       minute: "2-digit",
          //                       hour12: true,
          //                     })
          //                     .slice(0, 5)
          //                 : ""
          //             }
          //             onChange={(e) => handleTimeChange(e, "start_time")}
          //             className="w-full p-2 border border-gray-300 rounded"
          //           />
          //         </div>

          //         <div>
          //           <label className="text-gray-700 text-sm" htmlFor="end_time">
          //             <strong>End Time:</strong>
          //           </label>
          //           <input
          //             id="end_time"
          //             name="end_time"
          //             type="time"
          //             value={
          //               quiz.settings[0] &&
          //               quiz.settings[0].end_time
          //                 ? quiz.end_time
          //                     .toLocaleTimeString([], {
          //                       hour: "2-digit",
          //                       minute: "2-digit",
          //                       hour12: true,
          //                     })
          //                     .slice(0, 5)
          //                 : ""
          //             }
          //             onChange={(e) => handleTimeChange(e, "end_time")}
          //             className="w-full p-2 border border-gray-300 rounded"
          //           />
          //         </div>

          //         <div>
          //           <label className="text-gray-700 text-sm" htmlFor="quiz_key">
          //             <strong>Quiz Key:</strong>
          //           </label>
          //           <input
          //             id="quiz_key"
          //             name="quiz_key"
          //             type="text"
          //             value={ quiz.settings[0] && quiz.settings[0].quiz_key}
          //             onChange={handleInputChange}
          //             className="w-full p-2 border border-gray-300 rounded"
          //           />
          //         </div>
          //       </div>

          //       <Button
          //         className="bg-red-600 text-white hover:bg-red-700"
          //         onClick={() => { quizSettingsCreation();    setIsQuizsettings(false)}}
          //       >
          //         Create
          //       </Button>
          //       <Button
          //         className="bg-red-600 text-white  hover:bg-red-700"
          //         onClick={() => setIsQuizsettings(false)}
          //       >
          //         Close
          //       </Button>
          //     </DialogContent>
          //   </Dialog>

          //   {/* <Dialog open={issettingsopen} onOpenChange={setIsQuizsettings}>
          //   <DialogContent className="max-w-lg">
          //     <DialogHeader>
          //       <DialogTitle>{quiz.quiz_title}</DialogTitle>
          //     </DialogHeader>
          //     <div className="space-y-4">
          //       <p className="text-gray-700 text-sm">
          //         <strong>Difficulty Level:</strong> {quiz.difficulty_level}
          //       </p>
          //       <p className="text-gray-700 text-sm">
          //         <strong>Job ID:</strong> {quiz.job_id}
          //       </p>
          //       <p className="text-gray-700 text-sm">
          //         This is where the quiz content will be displayed.
          //       </p>
          //     </div>
          //     <Button
          //       className="bg-red-600 text-white mt-4 hover:bg-red-700"
          //       onClick={() => setIsQuizsettings(false)}
          //     >
          //       Close
          //     </Button>
          //   </DialogContent>
          // </Dialog> */}
