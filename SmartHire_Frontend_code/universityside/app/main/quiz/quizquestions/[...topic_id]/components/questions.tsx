"use client";
import React, { useEffect, useState } from "react";
import { useAppSelector } from "@/app/store/hooks";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"; // Import Select components
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { useAppDispatch } from "@/app/store/hooks";
import { int, setQuizData, str } from "@/app/store/slices/slice";
import { cn } from "@/lib/utils";
import { sendQuestionData } from "./sendQuestionId";

// Typings for MCQ Option
interface McqOption {
  option_text: string;
  is_correct: boolean;
}

// Typing for a Question
interface Question {
  question_text: string;
  is_verified: boolean;
  points: number;
  topic_id: number;
  difficulty: string;
  question_type: string;
//   topicIdd: int;
  options: McqOption[];
}

const TopicPage  = ({topicId_Is , quizid_Is}:{topicId_Is:int,quizid_Is:int}) => {
  const quiz = useAppSelector((state) => state.userData_Obj.quiz);
  
  const questionsAre=quiz.QuestionsBank.filter((question)=>question.topic_id==topicId_Is)
  console.log("QueationBank",quiz.QuestionsBank)
  const[topicinfo,settopicinfo]=useState<any>({})
  const topicfromstateIs=quiz.topics.find((topic)=>topic.id==topicId_Is)
  const dispatch = useAppDispatch();


  // States for creating a question
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState<boolean>(false);
  const [questionText, setQuestionText] = useState<string>("");
  const [points, setPoints] = useState<number>(0);
  const [difficulty, setDifficulty] = useState<string>("");
  const [questionType, setQuestionType] = useState<string>("");
  const [mcqOptions, setMcqOptions] = useState<McqOption[]>([
    { option_text: "", is_correct: false },
  ]);
//   const questionidarrayaddedtodb:number[]=[]
//   const [topicId, setTopicId] = useState<number>(0); // Topic ID for the current question

  // Questions array state
  const [questions, setQuestions] = useState<Question>();
  const [displayquestions, setdisplayQuestions] = useState<Question[]>([]);

  
  // Function to add a new question
  const handleCreateQuestion = async () => {
    const newQuestion: Question = {
      question_text: questionText,
      is_verified: true,
      points,
      topic_id: topicId_Is,
      difficulty,
    
      question_type: questionType,
      options: mcqOptions,
    };
    

     console.log(newQuestion)
    const {questionsData , options}  = await sendQuestionData(newQuestion , quizid_Is)
    
    // if (typeof result =="string"){
    //     console.log(`The is  an error sir please try again  the Error  is : ${result}` )
    // }
    // console.log(result)



    dispatch(setQuizData({ QuestionsBank: [...quiz.QuestionsBank, {question_text: questionText,
      is_verified: true,
      points,
      topic_id: topicId_Is,
      difficulty,
    
      question_type: questionType,
    
      id:questionsData.id ,
      mcq_options:options.map((option:any)=>({option_text:option.option_text, is_correct:option.is_correct, id:option.id} ))
        }] }));
       
        setQuestionText("")
        setPoints(0)
        setDifficulty("")
        setQuestionType("")
        setMcqOptions( [{ option_text: "", is_correct: false }])
    // setdisplayQuestions([...displayquestions, newQuestion]);
    // setQuestions(newQuestion);

    // Dispatch action to update the quiz data
    // dispatch(setQuizData({ topics: [...quiz.topics] }));

    // Close the modal after creating the question
    setIsQuestionModalOpen(false);
  };

  
//   const sendQuestionhandle=async()=>{
//     // console.log("hEllo")
// }
console.log(questionsAre)
  // Handle changes in MCQ options
  const handleMcqOptionChange = (index: number, field: keyof McqOption, value: any) => {
    // If the question type is Single Select, ensure only one correct answer
    if (questionType === "Single Select" && field === "is_correct") {
      const updatedOptions = mcqOptions.map((option, i) =>
        i === index ? { ...option, is_correct: true } : { ...option, is_correct: false }
      );
      setMcqOptions(updatedOptions);
    } else {
      const updatedOptions = [...mcqOptions];
      (updatedOptions[index][field] as any) = value;
      setMcqOptions(updatedOptions);
    }
  };

  const handleAddMcqOption = () => {
    setMcqOptions([...mcqOptions, { option_text: "", is_correct: false }]);
  };

  useEffect(()=>{
    const getTopicById =async()=>{
        const url=`http://localhost:8008/api/v1/topic/${topicId_Is}`
        const response = await fetch(url);
        if (!response.ok) {
          const result = await response.json() as {detail:string};
          throw new Error(result.detail || 'Failed to fetch topic data');
        }
        else{
          const result = await response.json();
          console.log("inopen qioz",result)
          settopicinfo(result)
        //   return result
        }
    }
    
    const questionsBytopic=async ()=>{
        const url=`http://localhost:8008/api/v1/question/ques/${topicId_Is}`
        const response = await fetch(url);
        if (!response.ok) {
          const result = await response.json() as {detail:string};
          console.log(result.detail || 'Failed to fetch topic data');
        }
        else{
          const result = await response.json();
          // console.log(   "Questions ", result.mcq_options)
          // result.map((question:any)=>{
          //   dispatch(setQuizData({ QuestionsBank: [...quiz.QuestionsBank,  {
          //     question_text: question.question_text,
          //     is_verified: question.is_verified,
          //     points: question.points,
          //     topic_id: question.topic_id,
          //     difficulty: question.difficulty,
          //     question_type: question.question_type,
        
          //     id: question.id,
          //     mcq_options: question.mcq_options.map((option:any)=>({
          //       option_text: option.option_text,
          //       is_correct: option.is_correct,
          //       id: option.id
          //     }))
          //   }]}));
          // })
         
          const updatedQuestions = result.map((question: any) => ({
            question_text: question.question_text,
            is_verified: question.is_verified,
            points: question.points,
            topic_id: question.topic_id,
            difficulty: question.difficulty,
            question_type: question.question_type,
            id: question.id,
            mcq_options: question.mcq_options.map((option: any) => ({
              option_text: option.option_text,
              is_correct: option.is_correct,
              id: option.id
            }))
          }));
          
          // Dispatch the updated list of questions to the state
          dispatch(setQuizData({
            QuestionsBank: [...quiz.QuestionsBank, ...updatedQuestions]  // Spread to combine both existing and new questions
          }));
        }
    }


    getTopicById()
    questionsBytopic()
  } ,[])


  return (
    <>
      <div className="bg-gray-50 min-h-screen">
        <div className="p-6 flex gap-8">
          {/* Topic Info Section (Top-Left) */}
          <div className="w-1/3">
            <div className="bg-white shadow rounded-lg p-4 space-y-4">
              <h2 className="text-lg font-semibold text-gray-800">Topic Details</h2>
              <p className="text-gray-700 text-sm">
                <strong>Topic Title:</strong> {topicfromstateIs?.title || topicinfo.title || "N.A"}
              </p>
              <p className="text-gray-700 text-sm">
                <strong>Description:</strong> {topicfromstateIs?.description || topicinfo.description || "N/A"}
              </p>
            </div>
          </div>

          {/* Create Question Button (Top-Right) */}
          <div className="flex-1 flex justify-center items-start">
            <Button
              className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700"
              onClick={() => setIsQuestionModalOpen(true)}
            >
              Create Question
            </Button>
          </div>

          {/* Modal for Creating Question */}
          <Dialog open={isQuestionModalOpen} onOpenChange={setIsQuestionModalOpen}>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Create a New Question</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                {/* Question Text */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Question</label>
                  <Input
                    placeholder="Enter question text"
                    value={questionText}
                    required
                    onChange={(e) => setQuestionText(e.target.value)}
                    className="mt-1"
                  />
                </div>
                {/* Points */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Points</label>
                  <Input
                    type="number"
                    placeholder="Enter points"
                    value={points}
                    required
                    onChange={(e) => setPoints(Number(e.target.value))}
                    className="mt-1"
                  />
                </div>
                {/* Difficulty - Select Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Difficulty</label>
                  <Select value={difficulty} onValueChange={setDifficulty}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select Difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {/* Question Type - Select Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Question Type</label>
                  <Select value={questionType} onValueChange={setQuestionType}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select Question Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single_select_mcq">Single Select</SelectItem>
                      <SelectItem value="multiple_select_mcq">Multi Select</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {/* MCQ Options */}
                <div className="space-y-2">
                  {mcqOptions.map((option, index) => (
                    <div key={index} className="flex gap-2 items-center">
                      <Input
                        placeholder="Option text"
                        value={option.option_text}
                        onChange={(e) =>
                          handleMcqOptionChange(index, "option_text", e.target.value)
                        }
                        className="mt-1"
                      />
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={option.is_correct}
                          onChange={() =>
                            handleMcqOptionChange(index, "is_correct", !option.is_correct)
                          }
                          className="mr-2"
                        />
                        Correct
                      </label>
                    </div>
                  ))}
                  <Button variant="outline" onClick={handleAddMcqOption}>
                    Add Option
                  </Button>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-4 mt-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsQuestionModalOpen(false)}
                    className="text-gray-700 border-gray-300 hover:bg-gray-100"
                  >
                    Cancel
                  </Button>
                  <Button
                    className="bg-blue-600 text-white hover:bg-blue-700"
                    onClick={handleCreateQuestion}
                  >
                    Create Question
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* List of Questions */}
        <div className="space-y-4 overflow-y-auto h-[70vh] pr-2">
          {questionsAre.length>0 &&  questionsAre.map((question, i) => (
            <Card
              key={i}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-white shadow-md rounded-lg cursor-pointer hover:shadow-lg"
            >
              <CardContent className="flex-1">
                <CardTitle className="text-lg font-semibold text-gray-800">
                  {question.question_text}
                </CardTitle>
                <p className="text-sm text-gray-600 mb-2">
                  Points: {question.points} | Difficulty: {question.difficulty} | Type: {question.question_type}
                </p>
                <div className="space-y-2">
                  {question.mcq_options.map((option, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={option.is_correct}
                        disabled
                        className="mr-2"
                      />
                      <span>{option.option_text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
};

export default TopicPage;
