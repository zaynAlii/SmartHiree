import SearchCom from "./component/search";
import Cookies from "js-cookie";
import CreateButton from "./component/ButtonCreate";
import Image from "next/image";
import JobsPage from "./component/createpost";
// import PostCratetion from  "./component/createpost";

// import PostCreati from "./component/createpost";
// import TimeZoneComponent from "./component/timezone";
// import { PostCreate } from "./component/PostCreate";


const UserFeed = () => {
  


  return (
    <div className="bg-gray-50 p-4 rounded-lg shadow-lg w-full">
      {/* Search Bar */}
      {/* <SearchCom /> */}

      {/* Create Post Button */}
      <div className="mb-4">
        <CreateButton />
        {/* <TimeZoneComponent/> */}
      </div>
       <JobsPage/>
        {/* <PostCreati /> */}

      
    </div>
  );
};

export default UserFeed;
