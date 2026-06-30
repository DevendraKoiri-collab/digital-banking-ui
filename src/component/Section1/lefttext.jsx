import React from "react";
import { MoveUpRight } from "lucide-react";

const Lefttext = () => {
  return (
    <div className="w-1/6 h-full flex flex-col justify-between pl-4 py-10">
      {/* Heading */}
      <div>
        <h1 className="text-4xl font-bold">Prospective</h1>
        <h1 className="text-4xl font-bold text-gray-500">Customer</h1>
        <h1 className="text-4xl font-bold">Segmentation</h1>
      </div>

      {/* Paragraph */}
      <p className="text-gray-600 font-medium leading-6">
        Depending on customer satisfaction and access to banking products,
        potential target audience can be divided into three groups.
      </p>

      {/* Arrow */}
      <div>
        <MoveUpRight className="mb-15" size={50} />
      </div>
    </div>
  );
};

export default Lefttext;