"use client";
import React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GrGallery } from "react-icons/gr";
import { AiOutlineHeart } from "react-icons/ai";
import { IoIosAlbums } from "react-icons/io";
import { usePathname } from "next/navigation";
import Link from "next/link";
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import DynamicFeedRoundedIcon from '@mui/icons-material/DynamicFeedRounded';
import ChatRoundedIcon from '@mui/icons-material/ChatRounded';
import Image from "next/image";


// const routes    = ["Dashboard", "Feed", "Jobs", "Quizes", "Friends", "Chat"]
const routes = [{route:"Dashboard" ,pathIs:"/main/Dashboard"},{route:"Feed" ,pathIs:"/main/feed"},{route:"Jobs" ,pathIs:"/main/jobs"},{route:"Quizes" ,pathIs:"/main/Quizes"},{route:"Friends" ,pathIs:"/main/Friends"},{route:"Chat" ,pathIs:"/main/Chat"}]  

const SideBar = () => {
//   const [path, setpath] = useState<string>("");
//   const pathname: string = usePathname();

// //   if (pathname) {
// //     setpath(pathname);
// //   }
  return (

    <div className={"pb-12 w-1/5 hide-scrollbar "}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="flex items-center px-3 py-2 font-extrabold">
            SMART HIRE
            {/* <img src={"/logo.png"} alt={"Smart Hire Logo"} width={"90%"} className={"mb-8"}/> */}
          </div>
          {/*<h2 className="scroll-m-20 font-extrabold mb-8 ml-4 tracking-tight text-2xl">*/}
          {/*  Smart Hire*/}
          {/*</h2>*/}
          <div className="space-y-4">
            <Link href="/main/Dashboard">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4"
              >
                <GridViewRoundedIcon/>
                Dashboard
              </Button>
            </Link>

            <Link href="/main/feed">
              <Button
                variant="ghost"
                className="w-full mt-2 justify-start flex space-x-4"
              >
                <DynamicFeedRoundedIcon/>
                Feed
              </Button>
            </Link>

            <Link href="/main/postjob">
              <Button
                variant="ghost"
                className="w-full mt-2 justify-start flex space-x-4"
              >
                <WorkRoundedIcon/>
                Posted Jobs
              </Button>
            </Link>

            {/* <Link href="/Favrt">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4"
              >
                <AiOutlineHeart size={25} />
                <div>Quizes</div>
              </Button>
            </Link> */}

            <Link href="/main/friends">
              <Button
                variant="ghost"
                className="w-full mt-2 justify-start flex space-x-4 "
              >
                <PeopleRoundedIcon/>
                Users
              </Button>
            </Link>

            {/* <Link href="/Favrt">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4"
              >
                <AiOutlineHeart size={25} />
                <div>Chat</div>
              </Button>
            </Link> */}

            <Link href="/main/candidates">
              <Button
                  variant="ghost"
                  className="w-full mt-2 justify-start flex space-x-4 "
              >
                <ChatRoundedIcon/>
                Candidates
              </Button>
            </Link>
            <Link href="/main/chat">
              <Button
                  variant="ghost"
                  className="w-full mt-2 justify-start flex space-x-4 "
              >
                <ChatRoundedIcon/>
                Messages
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
