import React from "react";
import { useNavigate } from "react-router-dom";

type Props = {
  image?: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  description?: string;
  title: string;
};

const LoginCard = ({ isOpen, onClose, title, image, description }: Props) => {
  if (!isOpen) return null;
  const navigate=useNavigate();

  return (
    <div className="fixed inset-0 flex items-center justify-center  bg-black-1 backdrop-blur-sm z-50">
      <div
        className="max-w-sm bg-slate-900 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition p-2 
      p-4 border border-gray-50 rounded-lg
                hover:outline hover:outline-2 hover:outline-indigo-500 
                hover:scale-100 transition duration-300 mt-10 justify-center 
     "
      >
        {/* Image */}
        <div className="h-50 border rounded bg-gray-500 flex justify-center">
          {image}
        </div>

        {/* Content */}
        <div className="p-4">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <p className="text-white mt-2">{description}</p>

          {/* Button */}
          <div className="flex gap-2">
            <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-bold"
            onClick={()=> navigate("/login")}
            >
              Login
            </button>

            <button
              className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-bold"
              onClick={() => onClose()}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginCard;
