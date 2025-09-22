"use client";

import React, { useEffect, useState } from "react";
import { useAppSelector } from "@/app/store/hooks";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { useAppDispatch } from "@/app/store/hooks";
import { int, setQuizData, str } from "@/app/store/slices/slice";
import { cn } from "@/lib/utils";
import { sendTopicData } from "./sendTopicDatareq";
import Link from "next/link";

const QuizPage = ({quiz_id}:{quiz_id:int}) => {
  const quiz = useAppSelector((state) => state.userData_Obj.quiz);

  const quizBase=quiz.quizBase
  
  let foundQuizIs:any={}

  if (quizBase.length > 0){
    foundQuizIs=quizBase.find((quiz)=>quiz.id==quiz_id)
  }
 
  
  const [result,setresult]=useState<any>({})
  const dispatch = useAppDispatch();
  // State for modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // States for input fields in the modal
  const [title, setTopicTitle] = useState("");
  const [description, setTopicDescription] = useState("");
  
  //   const [topicarray,setarraytopic]=useState<{title:str,des}>([])
  const handleCreateTopic = async () => {
    console.log("Topic Created:", { title, description });
    
    // Dispatch action to update the topics
    const {topic,quizz_id}:{topic:{title:str, id:int ,description:str,},quizz_id:int}  =await sendTopicData({title, description , quizId:quiz_id})
    if (typeof result === "string") {
        console.error( "Sorry sir there is an Error and the error is =>",result)
        return
      }
      console.log("result", result)
      dispatch(setQuizData({ topics: [...quiz.topics, { title: topic.title,description: topic.description,id:topic.id,quiz_id:quiz_id }] }));
      
      // Close the modal after creating the topic
      setIsModalOpen(false);
    };
    
    useEffect(()=>{
      
      const fetchQuizData=async()=>{
        const urlIS= `http://localhost:8008/api/v1/quiz/${quiz_id}`
        const response = await fetch(urlIS);
        if (!response.ok) {
          const result = await response.json() as {detail:string};
          //   throw new Error(result.detail || 'Failed to fetch quiz data');
          if (typeof result === "string") {
            console.log("Error:", result);
            return
          }
        }
        else{
          const result = await response.json();
          console.log("inopen qioz",result)
          setresult(result)
          return result
        }
        
      }
      const fetchTopicofQuiz=async ()=>{
        const urlIS= `http://localhost:8008/api/v1/quiz/topic/${quiz_id}`
        const response = await fetch(urlIS);
        if (!response.ok) {
          const result = await response.json() as {detail:string};
          //   throw new Error(result.detail || 'Failed to fetch quiz data');
          if (typeof result === "string") {
            console.log("Error:", result);
            return
          }
        }
        else{
          const result = await response.json();
          console.log("inopen qioz",result)
          
          const arrayofTopic=result.map((item:any)=>({
            title:item.title,
            description:item.description,
            id:item.id,
            quiz_id:quiz_id
          }))


          dispatch(setQuizData({topics:[...quiz.topics,...arrayofTopic]  }))
          return result
        }
      }
      
      fetchQuizData()
      fetchTopicofQuiz()
      // .then((data)=>{
        //   dispatch(setQuizData({quizBase:data}))
        // })
        .catch((error)=>{
          console.log(error)
        })
        
      },[])
      
      // console.log(quiz.topics);
      let  topicsofQuizIS:any=[]
      if (quiz.topics.length>0)
      {
        console.log("in if")
        console.log("toic to au",quiz.topics)
       topicsofQuizIS=quiz.topics.filter((topic)=>(topic.quiz_id==quiz_id))
       console.log("topicAree",topicsofQuizIS)
      }
      else{
        // return
      }
//   if (foundQuizIs.id){

  return (
    <>
      <div className="bg-gray-50 min-h-screen">

        <div className="p-6 flex gap-8">
          {/* Quiz Info (Top-Left) */}
          <div className="w-1/3">
            <div className="bg-white shadow rounded-lg p-4 space-y-4">
              <h2 className="text-lg font-semibold text-gray-800">Quiz Details</h2>
              <p className="text-gray-700 text-sm">
                <strong>Quiz Title:</strong> {foundQuizIs.quiz_title  || result.quiz_title || "N.A"}
              </p>
              <p className="text-gray-700 text-sm">
                <strong>Difficulty Level:</strong> {foundQuizIs.difficulty_level || result.difficulty_level || "N/A"}
              </p>
              {/* <p className="text-gray-700 text-sm">
                <strong>Job Title:</strong> {"N/A"}
              </p> */}
            </div>
          </div>

          {/* Right Side (Create Topic Button) */}
          <div className="flex-1 flex justify-center items-start">
            <Button
              className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700"
              onClick={() => setIsModalOpen(true)}
            >
              Create Topic
            </Button>
          </div>

          {/* Modal for Create Topic */}
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Create a New Topic</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                {/* Title Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Title</label>
                  <Input
                    placeholder="Enter topic title"
                    value={title}
                    onChange={(e) => setTopicTitle(e.target.value)}
                    className="mt-1"
                    required
                  />
                </div>
                {/* Description Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <Textarea
                    placeholder="Enter topic description"
                    value={description}
                    onChange={(e) => setTopicDescription(e.target.value)}
                    className="mt-1"
                    required
                  />
                </div>
                {/* Action Buttons */}
                <div className="flex justify-end gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setIsModalOpen(false)}
                    className="text-gray-700 border-gray-300 hover:bg-gray-100"
                  >
                    Cancel
                  </Button>
                  <Button
                    className="bg-blue-600 text-white hover:bg-blue-700"
                    onClick={handleCreateTopic}
                  >
                    Create
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Scrollable Topics List */}
        <div className="space-y-4 overflow-y-auto h-[70vh] pr-2">
          {topicsofQuizIS.length > 0 && topicsofQuizIS.map((topic:any, i:int) => (
            <Card
              key={i}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-white shadow-md rounded-lg cursor-pointer hover:shadow-lg"
            >
              <CardContent className="flex-1">
                <CardTitle className="text-lg font-semibold text-gray-800">
                  {topic.title ||"ok"}
                </CardTitle>
                <p className="text-sm text-gray-600 mb-2">
                  {topic.description}{" "}
                
                </p>
              </CardContent>
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-2 sm:gap-4">
                <div className="flex gap-2">
                <Link href={`/main/quiz/quizquestions/${quiz_id}/${topic.id}`}>
                  <Button
                    variant="default"
                    className={cn("bg-blue-500 text-white hover:bg-blue-600")}
                    >
                    Create Questions
                  </Button>
                      </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
// };

export default QuizPage;

























// "use client";

// import React, { useState } from "react";
// import { useAppSelector } from "@/app/store/hooks";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Card, CardContent, CardTitle } from "@/components/ui/card";
// import { useAppDispatch } from "@/app/store/hooks";
// import { setQuizData } from "@/app/store/slices/slice";
// import { cn } from "@/lib/utils";

// const QuizPage = () => {
//   const quiz = useAppSelector((state) => state.userData_Obj.quiz);
//   const dispatch = useAppDispatch();
//   // State for modal visibility
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   // States for input fields in the modal
//   const [topicTitle, setTopicTitle] = useState("");
//   const [topicDescription, setTopicDescription] = useState("");

//   const handleCreateTopic = () => {
//     console.log("Topic Created:", { topicTitle, topicDescription });

//     // Dispatch action to update the topics
//     dispatch(setQuizData({ topics: [...quiz.topics, { topicTitle, topicDescription }] }));

//     // Close the modal after creating the topic
//     setIsModalOpen(false);
//   };

//   return (
//     <>
//     <div className="bg-gray-50 min-h-screen">

//       <div className="p-6  flex gap-8">
//         {/* Quiz Info (Top-Left) */}
//         <div className="w-1/3">
//           <div className="bg-white shadow rounded-lg p-4 space-y-4">
//             <h2 className="text-lg font-semibold text-gray-800">Quiz Details</h2>
//             <p className="text-gray-700 text-sm">
//               <strong>Quiz Title:</strong> {quiz.quizBase.quiz_title || "N.A"}
//             </p>
//             <p className="text-gray-700 text-sm">
//               <strong>Difficulty Level:</strong> {quiz.quizBase.difficulty_level || "N/A"}
//             </p>
//             <p className="text-gray-700 text-sm">
//               <strong>Job Title:</strong> {"N/A"}
//             </p>
//           </div>
//         </div>

//         {/* Right Side (Create Topic Button) */}
//         <div className="flex-1 flex justify-center items-start">
//           <Button
//             className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700"
//             onClick={() => setIsModalOpen(true)}
//           >
//             Create Topic
//           </Button>
//         </div>

//         {/* Modal for Create Topic */}
//         <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
//           <DialogContent className="max-w-lg">
//             <DialogHeader>
//               <DialogTitle>Create a New Topic</DialogTitle>
//             </DialogHeader>
//             <div className="space-y-4 mt-4">
//               {/* Title Input */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Title</label>
//                 <Input
//                   placeholder="Enter topic title"
//                   value={topicTitle}
//                   onChange={(e) => setTopicTitle(e.target.value)}
//                   className="mt-1"
//                   />
//               </div>
//               {/* Description Input */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Description</label>
//                 <Textarea
//                   placeholder="Enter topic description"
//                   value={topicDescription}
//                   onChange={(e) => setTopicDescription(e.target.value)}
//                   className="mt-1"
//                   />
//               </div>
//               {/* Action Buttons */}
//               <div className="flex justify-end gap-4">
//                 <Button
//                   variant="outline"
//                   onClick={() => setIsModalOpen(false)}
//                   className="text-gray-700 border-gray-300 hover:bg-gray-100"
//                   >
//                   Cancel
//                 </Button>
//                 <Button
//                   className="bg-blue-600 text-white hover:bg-blue-700"
//                   onClick={handleCreateTopic}
//                   >
//                   Create
//                 </Button>
//               </div>
//             </div>
//           </DialogContent>
//         </Dialog>

//     </div>
       

//         <div className="space-y-4 overflow-y-auto  pr-2">
//         {quiz.topics.map((topic, i) => (
//           <Card
//             key={i}
//             className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-white shadow-md rounded-lg cursor-pointer hover:shadow-lg"
//           >
//             <CardContent className="flex-1">
//               <CardTitle className="text-lg font-semibold text-gray-800">
//                 {topic.title}
//               </CardTitle>
//               <p className="text-sm text-gray-600 mb-2">
//                 {topic.description}{" "}
//                 <a href="#" className="text-blue-500 font-medium hover:underline">
//                   Read more
//                 </a>
//               </p>
//             </CardContent>
//             <div className="flex flex-col sm:flex-row items-center sm:items-end gap-2 sm:gap-4">
//               <div className="flex gap-2">
//                 <Button
//                   variant="default"
//                   className={cn("bg-blue-500 text-white hover:bg-blue-600")}
//                 >
//                   Create Quiz
//                 </Button>
//               </div>
//             </div>
//           </Card>
//         ))}
//       </div>
//       </div>

//       {/* Scrollable Topics List */}
     
//     </>
//   );
// };

// export default QuizPage;
































// "use client";

// import React, { useState } from "react";
// import { useAppSelector } from "@/app/store/hooks";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import Link from "next/link";
// import { Card, CardContent, CardTitle } from "@/components/ui/card";
// import { useAppDispatch } from "@/app/store/hooks";
// import { setQuizData } from "@/app/store/slices/slice";
// import { cn } from "@/lib/utils";

// const QuizPage = () => {
//   const quiz = useAppSelector((state) => state.userData_Obj.quiz);
//   const dispatch=useAppDispatch()
//   // State for modal visibility
//   const [isModalOpen, setIsModalOpen] = useState(false);
  
//   // States for input fields in the modal
//   const [topicTitle, setTopicTitle] = useState("");
//   const [topicDescription, setTopicDescription] = useState("");

//   const handleCreateTopic = () => {
//     console.log("Topic Created:", { topicTitle, topicDescription });
     
//     dispatch(setQuizData({topics:[...quiz.topics,{topicTitle,topicDescription}]}))


//     setIsModalOpen(false); // Close the modal after creating the topic
//   };

//   return (
//     <>
//     <div className="p-6 bg-gray-50 min-h-screen flex gap-8">
//       {/* Quiz Info (Top-Left) */}
//       <div className="w-1/3">
//         <div className="bg-white shadow rounded-lg p-4 space-y-4">
//           <h2 className="text-lg font-semibold text-gray-800">Quiz Details</h2>
//           <p className="text-gray-700 text-sm">
//             <strong>Quiz Title:</strong> {quiz.quizBase.quiz_title || "N.A"}
//           </p>
//           <p className="text-gray-700 text-sm">
//             <strong>Difficulty Level:</strong> {quiz.quizBase.difficulty_level ||"N/A"}
//           </p>
//           <p className="text-gray-700 text-sm">
//             <strong>Job Title:</strong> {"N/A"}
//           </p>
//         </div>
//       </div>

//       {/* Right Side (Create Topic Button) */}
//       <div className="flex-1 flex justify-center items-start">
//         <Button
//           className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700"
//           onClick={() => setIsModalOpen(true)}
//           >
//           Create Topic
//         </Button>
//       </div>

//       {/* Modal for Create Topic */}
//       <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
//         <DialogContent className="max-w-lg">
//           <DialogHeader>
//             <DialogTitle>Create a New Topic</DialogTitle>
//           </DialogHeader>
//           <div className="space-y-4 mt-4">
//             {/* Title Input */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Title</label>
//               <Input
//                 placeholder="Enter topic title"
//                 value={topicTitle}
//                 onChange={(e) => setTopicTitle(e.target.value)}
//                 className="mt-1"
//                 />
//             </div>
//             {/* Description Input */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Description</label>
//               <Textarea
//                 placeholder="Enter topic description"
//                 value={topicDescription}
//                 onChange={(e) => setTopicDescription(e.target.value)}
//                 className="mt-1"
//                 />
//             </div>
//             {/* Action Buttons */}
//             <div className="flex justify-end gap-4">
//               <Button
//                 variant="outline"
//                 onClick={() => setIsModalOpen(false)}
//                 className="text-gray-700 border-gray-300 hover:bg-gray-100"
//                 >
//                 Cancel
//               </Button>
//               <Button
//                 className="bg-blue-600 text-white hover:bg-blue-700"
//                 onClick={handleCreateTopic}
//                 >
//                 Create
//               </Button>
//             </div>
//           </div>
//         </DialogContent>
//       </Dialog>

      
//     </div>
//     <div className="space-y-4 overflow-y-auto h-[70vh] pr-2">
//         {quiz.topics.map((topic,i) => (
//           <Card
//             key={i}
//             // onClick={() => openModal(job)}
//             className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 bg-white shadow-md rounded-lg cursor-pointer hover:shadow-lg"
//           >
//             <CardContent className="flex-1">
//               <CardTitle className="text-lg font-semibold text-gray-800">
//                 {topic.title}
//                 {/* <span className="ml-4 text-sm text-gray-500">{`${job.posted_at}`}</span> */}
//               </CardTitle>
//               <p className="text-sm text-gray-600 mb-2">
//                 {topic.description}{" "}
//                 <a
//                   href="#"
//                   className="text-blue-500 font-medium hover:underline"
//                 >
//                   Read more
//                 </a>
//               </p>
//             </CardContent>
//             {/* {isBeforeQuizDate(job.quiz_date) && */}
//             <div className="flex flex-col sm:flex-row items-center sm:items-end gap-2 sm:gap-4">
//               <div className="flex gap-2">
//                 {/* <Link > */}
//                 <Button
//                   variant="default"
//                   className={cn(" bg-blue-500 text-white hover:bg-blue-600")}
//                   >
//                   Create Quiz
//                 </Button>
//                   {/* </Link> */}
//                 {/* <Button
//                   variant="outline"
//                   className="border-gray-300 text-gray-700 hover:bg-gray-100"
//                 >
//                   Delete
//                 </Button> */}
//               </div>
//             </div>
//             {/* } */}
//           </Card>
//         ))}
//       </div> 
      
//                   </>
//   );
// };

// export default QuizPage;
