module.exports = {

"[project]/app/main/quiz/openQuiz/page.tsx [app-rsc] (ecmascript)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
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
}}),
"[project]/app/main/quiz/openQuiz/page.tsx [app-rsc] (ecmascript, Next.js server component)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
__turbopack_export_namespace__(__turbopack_import__("[project]/app/main/quiz/openQuiz/page.tsx [app-rsc] (ecmascript)"));
}}),
"[project]/.next-internal/server/app/main/quiz/openQuiz/page/actions.js [app-rsc] (ecmascript)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),

};

//# sourceMappingURL=_d5632d._.js.map