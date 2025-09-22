"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { int, setQuizData } from "@/app/store/slices/slice";
import { useAppDispatch } from "@/app/store/hooks";
import { useAppSelector } from "@/app/store/hooks";
import { sendQuizBaseReq } from "./sendquizbasereq";


// {
//     "difficulty_level": "easy",
//     "quiz_title": "TypeScript Quiz",
//     "random_flag": true,
//     "job_id":1
    
//   }
const CreateQuiz = ({ job_id }:{job_id:int}) => {
    console.log(job_id);
  const dispatch=useAppDispatch()  
  const quizBase=useAppSelector((state)=>state.userData_Obj.quiz.quizBase)
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    quiz_title: "",
    difficulty_level: "",
    random_flag: false,
    job_id: job_id,
    quizDate:"",
    time_limit:""
  });
  const { toast } = useToast();

  const handleInputChange = (e:any) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name] : value,
    });
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();

    // Add API logic here to submit the form
    console.log("Quiz Data Submitted:", formData);
    
    
    const result = await sendQuizBaseReq(formData);
    
    if (typeof result === "string") {
        console.log(result)
        toast({
        title: "Failed to create quiz",
        description: result,
        type: "error",
      });
      return;
    }

    dispatch(setQuizData({quizBase:formData}))  

    toast({
      title: "Quiz Created Successfully!",
      description: `Quiz "${formData.quiz_title}" has been created.`,
    });

    // Reset form and close modal
    setFormData({
      quiz_title: "",
      difficulty_level: "",
      random_flag: false,
      job_id: job_id,
      quizDate:"",
      time_limit:""
    });
    setIsOpen(false);
  };
  console.log(quizBase);

  return (
    <div>
      {/* Create Quiz Button */}
      <Button
        className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700"
        onClick={() => setIsOpen(true)}
      >
        Create Quiz
      </Button>
     

      {/* Modal for Quiz Form */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create Quiz</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Quiz Title */}
            <div>
              <Label htmlFor="quiz_title">Quiz Title</Label>
              <Input
                id="quiz_title"
                name="quiz_title"
                value={formData.quiz_title}
                onChange={handleInputChange}
                placeholder="Enter quiz title"
                required
              />
            </div>
            <div>
              <Label htmlFor="quiz_title">Quiz Date and Start Time </Label>
              <Input
                id="quiz_title"
                type="datetime-local"
                name="quizDate"
                value={formData.quizDate}
                onChange={handleInputChange}
                placeholder="Quiz Date and Start Time"
                required
              />
            </div>
            <div>
              <Label htmlFor="quiz_title">Time Limit</Label>
              <Input
                id="quiz_title"
                type="text"
                name="time_limit"
                value={formData.time_limit}
                onChange={handleInputChange}
                placeholder="Enter Time Limit e.g 1 hour 30 minutes , 1 hour , 2 hours"
                required
              />
            </div>

            {/* Difficulty Level */}
            <div>
              <Label htmlFor="difficulty_level">Difficulty Level</Label>
              <Select
                onValueChange={(value) =>
                  setFormData({ ...formData, difficulty_level: value })
                }
              >
                <SelectTrigger id="difficulty_level">
                  {formData.difficulty_level || "Select difficulty"}
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Easy">Easy</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Random Flag */}
            {/* <div className="flex items-center space-x-2">
              <Checkbox
                id="random_flag"
                name="random_flag"
                checked={formData.random_flag}
                onChange={handleInputChange}
              />
              <Label htmlFor="random_flag">Randomize Questions</Label>
            </div> */}

            {/* Job ID (Read-only) */}
            {/* <div>
              <Label htmlFor="job_id">Job ID</Label>
              <Input
                id="job_id"
                name="job_id"
                value={formData.job_id}
                readOnly
                className="bg-gray-100 cursor-not-allowed"
              />
            </div> */}

            {/* Footer Actions */}
            <DialogFooter>
              <Button type="submit" className="bg-green-600 text-white hover:bg-green-700">
                Submit
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsOpen(false)}
                className="hover:bg-gray-100"
              >
                Cancel
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CreateQuiz;




// import { int } from '@/app/store/slices/slice'
// import React from 'react'

// const createQuiz = ({job_id}:{job_id:int}) => {
//   return (
//     <div>createQuiz</div>
//   )
// }

// export default createQuiz