"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button"; // Example from ShadCN UI for Button
import Cookies from "js-cookie";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Link from "next/link";

export type questionIs_type = {
  difficulty: string;
  id: number;
  points: number;
  question_text: string;
  question_type: string;
};

export type optionsAre_type = {
  id: number;
  option_text: string;
  question_id: number;
  is_correct: boolean;
};

export type overallTypeQuiz = {
  single_select_mcq: { questionIs: questionIs_type; optionsAre: optionsAre_type[] }[];
  multiple_select_mcq: { questionIs: questionIs_type; optionsAre: optionsAre_type[] }[];
};

const Quiz = ({ quiz_id }: { quiz_id: string }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]); // For multiple select questions
  const [score, setScore] = useState<number>(0); // Track the total score
  const [percentage, setPercentage] = useState<number | null>(null); // Track the percentage
  const [timer, setTimer] = useState(20);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [QuizData, setQuizData] = useState<overallTypeQuiz | null>(null);
  const [questions, setQuestions] = useState<any[]>([]); // Store concatenated question set

  useEffect(() => {
    const fetchQuizData = async () => {
      const response = await fetch(
        `http://localhost:8008/api/v1/quiz/getquizwithdata/${quiz_id}`
      );
      if (!response.ok) {
        const result = (await response.json()) as { detail: string };
        console.log(result.detail);
      } else {
        const result = await response.json() as overallTypeQuiz;

        // Concatenate single_select_mcq and multiple_select_mcq with the question type
        const allQuestions = [
          ...result.single_select_mcq.map((q) => ({ ...q, type: 'single_select' })),
          ...result.multiple_select_mcq.map((q) => ({ ...q, type: 'multiple_select' }))
        ];

        setQuizData(result);
        setQuestions(allQuestions); // Store the concatenated questions
      }
    };
    fetchQuizData();
  }, [quiz_id]);

  useEffect(() => {
    if (timer === 0) {
      handleNextQuestion();
      setIsTimeUp(true);
    } else if (!isQuizCompleted) {
      const interval = setInterval(() => {
        setTimer((prevTimer) => {
          if (prevTimer <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prevTimer - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer, isQuizCompleted]);

  const handleNextQuestion = () => {
    // Evaluate the answer for the current question before moving on
    evaluateAnswer();

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOptions([]); // Reset selected options for multi-select
      setTimer(20);
      setIsTimeUp(false);
    } else {
      // Delay the completion to ensure final score is included
      setIsQuizCompleted(true);
    }
  };

  const handleOptionSelect = (option: string) => {
    // For single select question, just set the selected option
    setSelectedOptions([option]);
  };

  const handleMultiSelectOption = (option: string) => {
    // For multiple select question, toggle the selected option
    setSelectedOptions((prevSelected) =>
      prevSelected.includes(option)
        ? prevSelected.filter((opt) => opt !== option)
        : [...prevSelected, option]
    );
  };

  const handleNextClick = () => {
    if (selectedOptions.length > 0) {
      handleNextQuestion();
    }
  };

  // Evaluate answer for the current question
  const evaluateAnswer = () => {
    const currentQuestion = questions[currentQuestionIndex];
    const correctOptions = currentQuestion.optionsAre.filter(
      (option) => option.is_correct
    );

    if (currentQuestion.type === "single_select") {
      // For single select, check if the selected option is correct
      const selectedOption = currentQuestion.optionsAre.find(
        (option) => option.option_text === selectedOptions[0]
      );
      if (selectedOption && selectedOption.is_correct) {
        setScore((prevScore) => prevScore + currentQuestion.questionIs.points); // Add points for correct answer
      }
    } else if (currentQuestion.type === "multiple_select") {
      // For multiple select, evaluate the selections

      const correctSelectedOptions = selectedOptions.filter((selected) =>
        currentQuestion.optionsAre.some(
          (option) => option.option_text === selected && option.is_correct
        )
      );

      const incorrectSelectedOptions = selectedOptions.filter((selected) =>
        currentQuestion.optionsAre.some(
          (option) => option.option_text === selected && !option.is_correct
        )
      );

      if (incorrectSelectedOptions.length === 0) {
        const partialPoints =
          (correctSelectedOptions.length / correctOptions.length) * currentQuestion.questionIs.points;
        setScore((prevScore) => prevScore + partialPoints);
      } else {
        const partialPoints =
          (correctSelectedOptions.length / correctOptions.length) * currentQuestion.questionIs.points;
        setScore((prevScore) => prevScore + partialPoints);
      }
    }
  };

  // useEffect to calculate percentage when quiz is completed and score is updated
  useEffect(() => {
    if (isQuizCompleted) {
      calculatePercentage();
    }
  }, [isQuizCompleted, score]); // Depend on score and quiz completion

  const calculatePercentage = () => {
    const totalPoints = questions.reduce(
      (total, question) => total + question.questionIs.points,
      0
    );

    console.log("Total points for quiz:", totalPoints);
    console.log("Final score:", score);

    const scorePercentage = (score / totalPoints) * 100;
    console.log("Calculated percentage:", scorePercentage);
    setPercentage(scorePercentage); // Set the percentage
    sendScoreToBackend(scorePercentage); // Send score to backend
  };

  const sendScoreToBackend = async (percentage: number) => {
    
    const datatosendiS= {
      quiz_id,
      score: score.toString(),
      percentage: Math.round(percentage).toString(),
    }
    console.log("datatosendiS", datatosendiS);
    const token = Cookies.get("token")
    const response = await fetch(`http://localhost:8008/api/v1/quiz/submittedQuiz/${quiz_id}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(datatosendiS),
    });
    if (!response.ok) {
      const result = (await response.json()) as { detail: string };
      console.log(result.detail);
      console.log(`The error is from db Is ${result.detail}`);
    } else {
      console.log("Score sent to backend successfully");
    }
  };

  const currentQuestion = questions[currentQuestionIndex];

  if (!QuizData || !currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div>Loading quiz...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {isQuizCompleted ? (
        <Dialog
          open={isQuizCompleted}
          onOpenChange={() => setIsQuizCompleted(false)}
        >
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Quiz Completed!</DialogTitle>
            </DialogHeader>
            <p className="text-center text-xl">
              Congratulations! You have completed the quiz.
            </p>
            <p className="text-center text-xl font-bold">
              Your Score: {score} / {questions.reduce(
                (total, question) => total + question.questionIs.points,
                0
              )}
            </p>
            <p className="text-center text-xl font-bold">
              Your Percentage: {percentage !== null ? percentage.toFixed(2) : "0.00"}%
            </p>
            <Link href={"/main/Dashboard"}> 
              <Button
                className="bg-blue-600 text-white mt-4 hover:bg-blue-700"
              >
                Close
              </Button>
            </Link>
          </DialogContent>
        </Dialog>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-xl w-full">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {currentQuestion?.questionIs.question_text}
            {currentQuestion?.questionIs.question_type}
          </h2>
          <div className="space-y-4">
            {currentQuestion?.optionsAre.map((option:any, index:number) => (
              <button
                key={index}
                className={`w-full p-3 text-left border rounded-md ${
                  selectedOptions.includes(option.option_text)
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100"
                }`}
                onClick={() => {
                  if (currentQuestion.type === "single_select") {
                    handleOptionSelect(option.option_text); // For single select
                  } else {
                    handleMultiSelectOption(option.option_text); // For multi select
                  }
                }}
                disabled={isTimeUp}
              >
                {option.option_text}
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-between items-center">
            <div className="text-xl font-bold">{timer}s</div>
            <Button onClick={handleNextClick}>Next</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;






































// "use client";
// import React, { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button"; // Example from ShadCN UI for Button
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import Link from "next/link";

// export type questionIs_type = {
//   difficulty: string;
//   id: number;
//   points: number;
//   question_text: string;
//   question_type: string;
// };

// export type optionsAre_type = {
//   id: number;
//   option_text: string;
//   question_id: number;
//   is_correct: boolean;
// };

// export type overallTypeQuiz = {
//   single_select_mcq: { questionIs: questionIs_type; optionsAre: optionsAre_type[] }[];
//   multiple_select_mcq: { questionIs: questionIs_type; optionsAre: optionsAre_type[] }[];
// };

// const Quiz = ({ quiz_id }: { quiz_id: string }) => {
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
//   const [selectedOptions, setSelectedOptions] = useState<string[]>([]); // For multiple select questions
//   const [score, setScore] = useState<number>(0); // Track the total score
//   const [timer, setTimer] = useState(20);
//   const [isTimeUp, setIsTimeUp] = useState(false);
//   const [isQuizCompleted, setIsQuizCompleted] = useState(false);
//   const [QuizData, setQuizData] = useState<overallTypeQuiz | null>(null);
//   const [questions, setQuestions] = useState<any[]>([]); // Store concatenated question set

//   useEffect(() => {
//     const fetchQuizData = async () => {
//       const response = await fetch(
//         `http://localhost:8008/api/v1/quiz/getquizwithdata/${quiz_id}`
//       );
//       if (!response.ok) {
//         const result = (await response.json()) as { detail: string };
//         console.log(result.detail);
//       } else {
//         const result = await response.json() as overallTypeQuiz;

//         // Concatenate single_select_mcq and multiple_select_mcq with the question type
//         const allQuestions = [
//           ...result.single_select_mcq.map((q) => ({ ...q, type: 'single_select' })),
//           ...result.multiple_select_mcq.map((q) => ({ ...q, type: 'multiple_select' }))
//         ];

//         setQuizData(result);
//         setQuestions(allQuestions); // Store the concatenated questions
//       }
//     };
//     fetchQuizData();
//   }, [quiz_id]);

//   useEffect(() => {
//     if (timer === 0) {
//       handleNextQuestion();
//       setIsTimeUp(true);
//     } else if (!isQuizCompleted) {
//       const interval = setInterval(() => {
//         setTimer((prevTimer) => {
//           if (prevTimer <= 1) {
//             clearInterval(interval);
//             return 0;
//           }
//           return prevTimer - 1;
//         });
//       }, 1000);
//       return () => clearInterval(interval);
//     }
//   }, [timer, isQuizCompleted]);

//   const handleNextQuestion = () => {
//     // Evaluate the answer for the current question before moving on
//     evaluateAnswer();

//     if (currentQuestionIndex < questions.length - 1) {
//       setCurrentQuestionIndex(currentQuestionIndex + 1);
//       setSelectedOptions([]); // Reset selected options for multi-select
//       setTimer(20);
//       setIsTimeUp(false);
//     } else {
//       setIsQuizCompleted(true); // If no more questions, complete the quiz
//     }
//   };

//   const handleOptionSelect = (option: string) => {
//     // For single select question, just set the selected option
//     setSelectedOptions([option]);
//   };

//   const handleMultiSelectOption = (option: string) => {
//     // For multiple select question, toggle the selected option
//     setSelectedOptions((prevSelected) =>
//       prevSelected.includes(option)
//         ? prevSelected.filter((opt) => opt !== option)
//         : [...prevSelected, option]
//     );
//   };

//   const handleNextClick = () => {
//     if (selectedOptions.length > 0) {
//       handleNextQuestion();
//     }
//   };

//   // Evaluate answer for the current question
//   const evaluateAnswer = () => {
//     const currentQuestion = questions[currentQuestionIndex];
//     const correctOptions = currentQuestion.optionsAre.filter(
//       (option) => option.is_correct
//     );

//     if (currentQuestion.type === "single_select") {
//       // For single select, check if the selected option is correct
//       const selectedOption = currentQuestion.optionsAre.find(
//         (option) => option.option_text === selectedOptions[0]
//       );
//       if (selectedOption && selectedOption.is_correct) {
//         setScore((prevScore) => prevScore + currentQuestion.questionIs.points); // Add points for correct answer
//       }
//     } else if (currentQuestion.type === "multiple_select") {
//       // For multiple select, evaluate the selections

//       // Identify all the correct options the user selected
//       const correctSelectedOptions = selectedOptions.filter((selected) =>
//         currentQuestion.optionsAre.some(
//           (option) => option.option_text === selected && option.is_correct
//         )
//       );

//       // Identify any incorrect options the user selected
//       const incorrectSelectedOptions = selectedOptions.filter((selected) =>
//         currentQuestion.optionsAre.some(
//           (option) => option.option_text === selected && !option.is_correct
//         )
//       );

//       // If no incorrect options selected, calculate partial points
//       if (incorrectSelectedOptions.length === 0) {
//         const partialPoints =
//           (correctSelectedOptions.length / correctOptions.length) * currentQuestion.questionIs.points;
//         setScore((prevScore) => prevScore + partialPoints); // Partial points
//       } else {
//         // If any incorrect option is selected, still calculate partial points
//         const partialPoints =
//           (correctSelectedOptions.length / correctOptions.length) * currentQuestion.questionIs.points;
//         setScore((prevScore) => prevScore + partialPoints); // Partial points
//       }
//     }
//   };

//   const currentQuestion = questions[currentQuestionIndex];

//   if (!QuizData || !currentQuestion) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <div>Loading quiz...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       {isQuizCompleted ? (
//         <Dialog
//           open={isQuizCompleted}
//           onOpenChange={() => setIsQuizCompleted(false)}
//         >
//           <DialogContent className="max-w-lg">
//             <DialogHeader>
//               <DialogTitle>Quiz Completed!</DialogTitle>
//             </DialogHeader>
//             <p className="text-center text-xl">
//               Congratulations! You have completed the quiz.
//             </p>
//             <p className="text-center text-xl font-bold">
//               Your Score: {score} / {questions.reduce(
//                 (total, question) => total + question.questionIs.points,
//                 0
//               )}
//             </p>
//             <Link href={"/main/availableQuizes"}> 
//             <Button
//               className="bg-blue-600 text-white mt-4 hover:bg-blue-700"
//               // onClick={() => setIsQuizCompleted(false)}
//               >
//               Close
//             </Button>
//               </Link>
//           </DialogContent>
//         </Dialog>
//       ) : (
//         <div className="bg-white p-6 rounded-lg shadow-lg max-w-xl w-full">
//           <h2 className="text-2xl font-bold text-gray-800 mb-4">
//             {currentQuestion?.questionIs.question_text}
//           </h2>
//           <div className="space-y-4">
//             {currentQuestion?.optionsAre.map((option:any, index:number) => (
//               <button
//                 key={index}
//                 className={`w-full p-3 text-left border rounded-md ${
//                   selectedOptions.includes(option.option_text)
//                     ? "bg-blue-500 text-white"
//                     : "bg-gray-100"
//                 }`}
//                 onClick={() => {
//                   if (currentQuestion.type === "single_select") {
//                     handleOptionSelect(option.option_text); // For single select
//                   } else {
//                     handleMultiSelectOption(option.option_text); // For multi select
//                   }
//                 }}
//                 disabled={isTimeUp}
//               >
//                 {option.option_text}
//               </button>
//             ))}
//           </div>
//           <div className="mt-6 flex justify-between items-center">
//             <div className="text-xl font-bold">{timer}s</div>
//             <Button onClick={handleNextClick}>Next</Button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Quiz;


























































// // "use client";
// // import React, { useState, useEffect } from "react";
// // import { Button } from "@/components/ui/button"; // Example from ShadCN UI for Button
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogHeader,
// //   DialogTitle,
// // } from "@/components/ui/dialog";

// // export type questionIs_type = {
// //   difficulty: string;
// //   id: number;
// //   points: number;
// //   question_text: string;
// //   question_type: string;
// // };

// // export type optionsAre_type = {
// //   id: number;
// //   option_text: string;
// //   question_id: number;
// //   is_correct: boolean;
// // };

// // export type overallTypeQuiz = {
// //   single_select_mcq: { questionIs: questionIs_type; optionsAre: optionsAre_type[] }[];
// //   multiple_select_mcq: { questionIs: questionIs_type; optionsAre: optionsAre_type[] }[];
// // };

// // const Quiz = ({ quiz_id }: { quiz_id: string }) => {
// //   const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
// //   const [selectedOptions, setSelectedOptions] = useState<string[]>([]);  // For multiple select questions
// //   const [timer, setTimer] = useState(20);
// //   const [isTimeUp, setIsTimeUp] = useState(false);
// //   const [isQuizCompleted, setIsQuizCompleted] = useState(false);
// //   const [QuizData, setQuizData] = useState<overallTypeQuiz | null>(null);
// //   const [questions, setQuestions] = useState<any[]>([]);  // Store concatenated question set

// //   useEffect(() => {
// //     const fetchQuizData = async () => {
// //       const response = await fetch(
// //         `http://localhost:8008/api/v1/quiz/getquizwithdata/${quiz_id}`
// //       );
// //       if (!response.ok) {
// //         const result = (await response.json()) as { detail: string };
// //         console.log(result.detail);
// //       } else {
// //         const result = await response.json() as overallTypeQuiz;

// //         // Concatenate single_select_mcq and multiple_select_mcq with the question type
// //         const allQuestions = [
// //           ...result.single_select_mcq.map((q) => ({ ...q, type: 'single_select' })),
// //           ...result.multiple_select_mcq.map((q) => ({ ...q, type: 'multiple_select' }))
// //         ];

// //         setQuizData(result);
// //         setQuestions(allQuestions);  // Store the concatenated questions
// //         console.log(result);
// //       }
// //     };
// //     fetchQuizData();
// //   }, [quiz_id]);

// //   useEffect(() => {
// //     if (timer === 0) {
// //       handleNextQuestion();
// //     } else if (!isQuizCompleted) {
// //       const interval = setInterval(() => {
// //         setTimer((prevTimer) => prevTimer - 1);
// //       }, 1000);
// //       return () => clearInterval(interval);
// //     }
// //   }, [timer, isQuizCompleted]);

// //   const handleNextQuestion = () => {
// //     if (currentQuestionIndex < questions.length - 1) {
// //       setCurrentQuestionIndex(currentQuestionIndex + 1);
// //       setSelectedOptions([]);  // Reset selected options for multi-select
// //       setTimer(20);
// //       setIsTimeUp(false);
// //     } else {
// //       setIsQuizCompleted(true);  // If no more questions, complete the quiz
// //     }
// //   };

// //   const handleOptionSelect = (option: string) => {
// //     // For single select question, just set the selected option
// //     setSelectedOptions([option]);
// //   };

// //   const handleMultiSelectOption = (option: string) => {
// //     // For multiple select question, toggle the selected option
// //     setSelectedOptions(prevSelected =>
// //       prevSelected.includes(option) 
// //         ? prevSelected.filter((opt) => opt !== option)
// //         : [...prevSelected, option]
// //     );
// //   };

// //   const handleNextClick = () => {
// //     if (selectedOptions.length > 0) {
// //       handleNextQuestion();
// //     }
// //   };

// //   const currentQuestion = questions[currentQuestionIndex];

// //   if (!QuizData || !currentQuestion) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center bg-gray-100">
// //         <div>Loading quiz...</div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-100">
// //       {isQuizCompleted ? (
// //         <Dialog
// //           open={isQuizCompleted}
// //           onOpenChange={() => setIsQuizCompleted(false)}
// //         >
// //           <DialogContent className="max-w-lg">
// //             <DialogHeader>
// //               <DialogTitle>Quiz Completed!</DialogTitle>
// //             </DialogHeader>
// //             <p className="text-center text-xl">
// //               Congratulations! You have completed the quiz.
// //             </p>
// //             <Button
// //               className="bg-blue-600 text-white mt-4 hover:bg-blue-700"
// //               onClick={() => setIsQuizCompleted(false)}
// //             >
// //               Close
// //             </Button>
// //           </DialogContent>
// //         </Dialog>
// //       ) : (
// //         <div className="bg-white p-6 rounded-lg shadow-lg max-w-xl w-full">
// //           <h2 className="text-xl font-bold text-gray-800 mb-2">
// //             {currentQuestion?.questionIs.question_text}

// //           </h2>
// //             <p className="mb-1 ">{currentQuestion?.questionIs.question_type} </p>
// //           <div className="space-y-4">
// //             {currentQuestion?.optionsAre.map((option, index) => (
// //               <button
// //                 key={index}
// //                 className={`w-full p-3 text-left border rounded-md ${
// //                   selectedOptions.includes(option.option_text)
// //                     ? "bg-blue-500 text-white"
// //                     : "bg-gray-100"
// //                 }`}
// //                 onClick={() => {
// //                   if (currentQuestion.type === 'single_select') {
// //                     handleOptionSelect(option.option_text);  // For single select
// //                   } else {
// //                     handleMultiSelectOption(option.option_text);  // For multi select
// //                   }
// //                 }}
// //                 disabled={isTimeUp}
// //               >
// //                 {option.option_text}
// //               </button>
// //             ))}
// //           </div>
// //           <div className="flex justify-between items-center mt-4">
// //             <div className="text-xl text-gray-700">{timer}s</div>
// //             <Button
// //               className="bg-blue-600 text-white hover:bg-blue-700"
// //               onClick={handleNextClick}
// //               disabled={selectedOptions.length === 0 || isTimeUp}
// //             >
// //               Next
// //             </Button>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default Quiz;





















































// // "use client";
// // import React, { useState, useEffect } from "react";
// // import { Button } from "@/components/ui/button"; // Example from ShadCN UI for Button
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogHeader,
// //   DialogTitle,
// // } from "@/components/ui/dialog";
// // import { int, str } from "@/app/store/slices/slice";

// // export type questionIs_type = {
// //   difficulty: str;
// //   id: int;
// //   points: int;
// //   question_text: str;
// //   question_type: str;
// // };

// // export type optionsAre_type = {
// //   id: int;
// //   option_text: str;
// //   question_id: int;
// //   is_correct: boolean;
// // };

// // export type overallTypeQuiz = {
// //   single_select_mcq: { questionIs: questionIs_type; optionsAre: optionsAre_type[] }[];
// //   multiple_select_mcq: { questionIs: questionIs_type; optionsAre: optionsAre_type[] }[];
// // };

// // const Quiz = ({ quiz_id }: { quiz_id: str }) => {
// //   const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
// //   const [selectedOption, setSelectedOption] = useState<string | null>(null);
// //   const [timer, setTimer] = useState(20);
// //   const [isTimeUp, setIsTimeUp] = useState(false);
// //   const [isQuizCompleted, setIsQuizCompleted] = useState(false);
// //   const [QuizData, setQuizData] = useState<overallTypeQuiz | null>(null);

// //   useEffect(() => {
// //     const fetchQuizData = async () => {
// //       const response = await fetch(
// //         `http://localhost:8008/api/v1/quiz/getquizwithdata/${quiz_id}`
// //       );
// //       if (!response.ok) {
// //         const result = (await response.json()) as { detail: str };
// //         console.log(result.detail);
// //       } else {
// //         const result = await response.json() as overallTypeQuiz;
// //         setQuizData(result);
// //         console.log(result);
// //       }
// //     };
// //     fetchQuizData();
// //   }, [quiz_id]);

// //   useEffect(() => {
// //     if (timer === 0) {
// //       handleNextQuestion();
// //     } else if (!isQuizCompleted) {
// //       const interval = setInterval(() => {
// //         setTimer((prevTimer) => prevTimer - 1);
// //       }, 1000);
// //       return () => clearInterval(interval);
// //     }
// //   }, [timer, isQuizCompleted]);

// //   const handleNextQuestion = () => {
// //     console.log(getCurrentQuestionSet().length)
// //     if (currentQuestionIndex < getCurrentQuestionSet().length - 1) {
// //       setCurrentQuestionIndex(currentQuestionIndex + 1);
// //       setSelectedOption(null);
// //       setTimer(20);
// //       setIsTimeUp(false);
// //     } else {
// //       setIsQuizCompleted(true);
// //     }
// //   };

// //   const handleOptionSelect = (option: string) => {
// //     setSelectedOption(option);
// //   };

// //   const handleNextClick = () => {
// //     if (selectedOption) {
// //       handleNextQuestion();
// //     }
// //   };

// //   // Ensure QuizData is not null before accessing the questions
// //   const getCurrentQuestionSet = () => {
// //     if (!QuizData) return [];  // Return an empty array if QuizData is not available
// //     // Here we handle the first question from `single_select_mc` for demonstration
// //     return QuizData.single_select_mcq; // Can modify this logic based on what question set you're using
// //   };

// //   // Ensure we don't attempt to access undefined or empty data
  
// // //   console.log("quizData",QuizData)
// // //   console.log("getCurrentQuestionSet",getCurrentQuestionSet())
// //   if (!QuizData || getCurrentQuestionSet().length === 0) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center bg-gray-100">
// //         <div>Loading quiz...</div>
// //       </div>
// //     );
// //   }
// //   const currentQuestion = getCurrentQuestionSet()[currentQuestionIndex] || null;

// //   if (!QuizData || !currentQuestion) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center bg-gray-100">
// //         <div>Loading quiz...</div>
// //       </div>
// //     );
// //   }

// //   return (

// //     <div className="min-h-screen flex items-center justify-center bg-gray-100">
// //       {isQuizCompleted ? (
// //         <Dialog
// //           open={isQuizCompleted}
// //           onOpenChange={() => setIsQuizCompleted(false)}
// //         >
// //           <DialogContent className="max-w-lg">
// //             <DialogHeader>
// //               <DialogTitle>Quiz Completed!</DialogTitle>
// //             </DialogHeader>
// //             <p className="text-center text-xl">
// //               Congratulations! You have completed the quiz.
// //             </p>
// //             <Button
// //               className="bg-blue-600 text-white mt-4 hover:bg-blue-700"
// //               onClick={() => setIsQuizCompleted(false)}
// //             >
// //               Close
// //             </Button>
// //           </DialogContent>
// //         </Dialog>
// //       ) : (
// //         <div className="bg-white p-6 rounded-lg shadow-lg max-w-xl w-full">
// //           <h2 className="text-2xl font-bold text-gray-800 mb-4">
// //             {currentQuestion.questionIs.question_text}
// //           </h2>
// //           <div className="space-y-4">
// //             {currentQuestion.optionsAre.map((option, index) => (
// //               <button
// //                 key={index}
// //                 className={`w-full p-3 text-left border rounded-md ${
// //                   selectedOption === option.option_text
// //                     ? "bg-blue-500 text-white"
// //                     : "bg-gray-100"
// //                 }`}
// //                 onClick={() => handleOptionSelect(option.option_text)}
// //                 disabled={isTimeUp}
// //               >
// //                 {option.option_text}
// //               </button>
// //             ))}
// //           </div>
// //           <div className="flex justify-between items-center mt-4">
// //             <div className="text-xl text-gray-700">{timer}s</div>
// //             <Button
// //               className="bg-blue-600 text-white hover:bg-blue-700"
// //               onClick={handleNextClick}
// //               disabled={!selectedOption || isTimeUp}
// //             >
// //               Next
// //             </Button>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default Quiz;
