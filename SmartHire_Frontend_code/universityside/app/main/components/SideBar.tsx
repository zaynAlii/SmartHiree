"use client";
import React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GrGallery } from "react-icons/gr";
import { AiOutlineHeart } from "react-icons/ai";
import { IoIosAlbums } from "react-icons/io";
import { usePathname } from "next/navigation";
import Link from "next/link";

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
          <h2 className="scroll-m-20 font-extrabold mb-5  ml-4 tracking-tight text-2xl">
            
          </h2>
          <div className="space-y-1">
            <Link href="/main/Dashboard">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4 mt-2 border"
              >
                {/* <GrGallery size={25} /> */}

                <div> Dashboard </div>
              </Button>
            </Link>

            {/* <Link href="/main/feed">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4"
              >
                <GrGallery size={25} />

                <div> Feed</div>
              </Button>
            </Link> */}

            {/* <Link href="/main/jobs">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4 mt-2"
              >
                <IoIosAlbums size={25} />
                <div>Jobs</div> */}
              {/* </Button> */}
            {/* </Link> */}
            <Link href="/main/postjob/">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4 mt-2"
              >
                {/* <IoIosAlbums size={25} /> */}
                <div>Post Jobs</div>
              </Button>
            </Link>
            <Link href="/main/candidates/">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4 mt-2"
              >
                {/* <IoIosAlbums size={25} /> */}
                <div>Candidates</div>
              </Button>
            </Link>
            <Link href="/main/friends/">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4 mt-2"
              >
                {/* <IoIosAlbums size={25} /> */}
                <div>Friends</div>
              </Button>
            </Link>
            <Link href="/main/feed/">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4 mt-2"
              >
                {/* <IoIosAlbums size={25} /> */}
                <div>Feed</div>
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

            {/* <Link href="/main/Friend">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4"
              >
                <AiOutlineHeart size={25} />
                <div>Friends</div>
              </Button>
            </Link> */}

            {/* <Link href="/Favrt">
              <Button
                variant="ghost"
                className="w-full justify-start flex space-x-4"
              >
                <AiOutlineHeart size={25} />
                <div>Chat</div>
              </Button>
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
