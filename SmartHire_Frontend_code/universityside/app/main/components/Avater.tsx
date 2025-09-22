"use client";
import React, { useEffect , useState } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { getDpIs } from "./getDp";
import { str } from "@/app/store/slices/slice";

const Avater = () => {
  const [dp,setdp]=useState<string>("");
  useEffect(() => {
    const getDp = async () => {
      const result:{profile_picture_url:str}|str = await getDpIs();
      if (typeof result === "string") {
        console.log("sorry sir there is an error plz try again ", result);
      } else {
        setdp(result.profile_picture_url);
      }
    };
    getDp();
  }, []);
  return (
    <>
      <Avatar>
        <AvatarImage src={`http://localhost:8004/${dp}`} />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    </>
  );
};

export default Avater;
