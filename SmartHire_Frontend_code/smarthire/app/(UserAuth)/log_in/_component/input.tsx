import React from "react";

// const InputFiled=({name,type,id,usernameIs,onChange,required,placeholder}:{name:string,type:string,id:string,usernameIs:string,onChange:any,required:boolean,placeholder:string})=>{
const InputFiled = (obj: {
  name: string;
  type: string;
  id: string;
  usernameIs: string;
  stateChange: any;
  required: boolean;
  placeholder: string;
}) => {
  console.log(obj.stateChange);
  return (
    <input
      type="email"
      id="email"
      name="email"
      value={obj.usernameIs}
      onChange={(e:any)=>{obj.stateChange(e)}}
      required
      className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
      placeholder="Enter your email"
    />
  );
};

export default InputFiled;
