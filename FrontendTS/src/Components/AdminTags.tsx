import React from "react";

type Props = {
  title: string;
  value: number;
};

const AdminTags = ({ title, value }: Props) => {
  return (
    <div className="h h-full w-[25%]  flex flex-col p-3 border border-white/20 rounded-xl bg-white/5 backdrop-blur-md">
      <div className="">
        <p className="t text-gray-400 font-bold text-[-50%]">{title}</p>
        <p className="t text-white font-bold text-2xl">{value}</p>
      </div>
    </div>
  );
};

export default AdminTags;
