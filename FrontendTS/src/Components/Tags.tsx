import React from "react";
type Props = {
  title: string;
  image: React.ReactNode;
  onClick?: () => void;
};

const Tags = ({ title, image,onClick }: Props) => {
  return (
    <div className="flex justify-center">
      <div onClick={onClick}
       className="border-2 border-white h-16 w-52 rounded-2xl mt-2 flex gap-3 justify-center items-center hover:border-indigo-400 hover:bg-indigo-400 hover:text-white transition-all duration-300 cursor-pointer">
        <h1 className="t text-white font-bold text-2xl">{title}</h1>

        <div className="">{image}</div>
      </div>
    </div>
  );
};

export default Tags;
