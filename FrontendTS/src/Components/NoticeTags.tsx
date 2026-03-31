import React from "react";
import { useNavigate } from "react-router-dom";

type NoticeProps = {
  id: number;
  title: string;
};

const NoticeTags = ({ title, id }: NoticeProps) => {
    const navigate=useNavigate();
  return (
    <div className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white shadow hover:shadow-md transition flex items-center justify-between ">
      {/* Left */}
      <p className="text-sm font-medium">{title}</p>

      {/* Right (optional tag/badge) */}
      <span className="text-xs bg-indigo-600 px-2 py-1 rounded-full cursor-pointer" onClick={()=> navigate(`/notices/${id}`)}>
        Notice
      </span>
    </div>
  );
};

export default NoticeTags;
