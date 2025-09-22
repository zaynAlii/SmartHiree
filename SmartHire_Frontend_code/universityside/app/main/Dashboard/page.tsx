// DashboardRight.jsx

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import FeedOutlinedIcon from '@mui/icons-material/FeedOutlined';
import PersonIcon from '@mui/icons-material/Person';
import WorkspacesIcon from '@mui/icons-material/Workspaces';


const stats = [
  { title: "Post Likes", value: 102, color: "text-purple-500", bgColor: "bg-purple-100" },
  { title: "Post Comments", value: 24, color: "text-blue-500", bgColor: "bg-blue-100" },
  { title: "Post Shares", value: 12, color: "text-red-500", bgColor: "bg-red-100" },
  { title: "New Follow", value: 18, color: "text-pink-500", bgColor: "bg-pink-100" },
];

const DashboardRight = () => {
  return (
    <div className="px-32 pt-16 bg-gray-50 min-h-screen ">
      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="hover:shadow-lg transition duration-300 ease-in-out" style={{backgroundColor: '#fce5ed'}}>
          <CardContent className="p-6 flex items-center justify-center">
            <div className="flex flex-col items-center justify-center">
              
              <Link href={"/main/postjob/"}>
              {/* <img src={"/posted.png"} alt={"Jobs"} width={"60%"} /> */}
              {/* <div className="text-blue-500 text-xl">📄</div> */}
              <WorkspacesIcon sx={{fontSize: 110}} />

              <CardTitle className="mt-4 text-center font-bold">Posted Jobs</CardTitle>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition duration-300 ease-in-out" style={{backgroundColor: '#e3ecf1'}}>
          <CardContent className="p-6 flex items-center justify-center">
            <div className="flex flex-col items-center">
              {/*<div className="text-blue-500 text-4xl">✅</div>*/}
              <Link href={"/main/availableQuizes/"}>
                <FeedOutlinedIcon sx={{fontSize: 110}} />
              <CardTitle className="mt-4 text-center font-bold">Quizes </CardTitle>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition duration-300 ease-in-out" style={{backgroundColor: '#ffebff'}}>
          <CardContent className="p-6 flex items-center justify-center">
            <div className="flex flex-col items-center">
              {/*<div className="text-black text-4xl">👤</div>*/}
              <Link href={"/main/showprofile"}>
                <PersonIcon sx={{fontSize: 110}} />
              <CardTitle className="mt-4 text-center font-bold">View Profile</CardTitle>
              </Link>  
            
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stats.map((stat, index) => (
          <Card
            key={index}
            className="hover:shadow-lg transition duration-300 ease-in-out"
          >
            <CardContent className={`p-6 ${stat.bgColor} rounded-lg flex flex-col items-center justify-center`}>
              <div className={`text-5xl font-bold ${stat.color}`}>{stat.value}</div>
              <CardTitle className="mt-2 text-center font-semibold text-gray-700">
                {stat.title}
              </CardTitle>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DashboardRight;
