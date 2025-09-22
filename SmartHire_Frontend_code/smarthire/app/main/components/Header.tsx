
import React from 'react';

import Avater from './Avater';


function Page() {
 
  return (
    <div className="flex  h-16 items-center px-4  ">

    <div className=' font-extrabold tracking-tight text-xl'> SMART-HIRE </div>

    <div className="ml-auto flex items-center space-x-4">
       <Avater/>
      
    </div>
  </div>
  );
}

export default Page;