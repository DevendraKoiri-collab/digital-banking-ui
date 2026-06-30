import React from "react";
import { ArrowRight } from "lucide-react";

const Rightcard = (props) => {
  return (
    <div className="h-full w-1/4">
      <div
        className="h-[90%] w-full rounded-2xl bg-cover bg-center flex flex-col justify-between p-6"
       style={{
  backgroundImage: `url(${props.img})`,
   }}
      >
        {/* Top Circle */}
        <div className="h-10 w-10 rounded-full text-2xl bg-white flex justify-center items-center font-medium " >{props.id}</div>

        {/* Text */}
        <p className=" text-lg font-medium leading-7 tracking-wide  text-white mt-45">
          {props.intro}
          
        </p>

        {/* Bottom Button */}
        <div className="flex items-center gap-2">
          <div className="h-9 w-40 rounded-full bg-blue-500 flex justify-center items-center font-medium text-white">{props.btn}</div>

          <div className="out h-9 w-9 rounded-full bg-blue-500 flex items-center justify-center"><ArrowRight className="w-6 h-6 text-white" /></div>
        </div>
      </div>
    </div>
  );
};

export default Rightcard;