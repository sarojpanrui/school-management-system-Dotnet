import axios from "axios";
import { Sidebar } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Sideber from "../Components/Sideber";

type NoticeType ={
    id ?: number,
    title:string,
    description:string,
    createdBy?:string,
    createdAt?:Date
}

const NoticeView = () => {
  const { id } = useParams();

  const [notice, setNotice] = useState<NoticeType>();

  const fetchNotice = async () => {
    const res = await axios.get(
      `https://localhost:7167/api/Notice/${id}`
    );
    setNotice(res.data);
  };

  useEffect(() => {
    fetchNotice();
  }, [id]);

  const handleDownload = () => {
    window.print(); 
  };

  if (!notice) {
    return (
      <div className="text-center mt-10 text-gray-500">
        Loading notice...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-200 p-6 flex justify-center">
      <div className="bg-white w-[800px] p-10 shadow-lg" id="print-area">
        
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold uppercase">
            School Management System
          </h1>
          <p className="text-sm text-gray-600">
            Official Notice
          </p>
        </div>

        {/* Date */}
        <div className="flex justify-between mb-6 text-sm">
          <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
          <p><strong>Notice ID:</strong> {notice.id}</p>
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-center underline mb-6">
          {notice.title}
        </h2>

        {/* Body */}
        <p className="text-gray-800 leading-7 text-justify">
          {notice.description}
        </p>

        {/* Footer */}
        <div className="mt-12 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">
              Issued By:
            </p>
            <p className="font-semibold">
              {notice.createdBy || "Admin"}
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-gray-600">
              Signature
            </p>
            <div className="mt-6 border-t w-40"></div>
          </div>
        </div>

        {/* Download Button (hidden in print) */}
        <div className="mt-10 text-center print:hidden">
          <button
            onClick={handleDownload}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded"
          >
            Download / Print
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoticeView;