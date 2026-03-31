import { createContext, useEffect, useState } from "react";
import api from "../api/axios";

type Complaint = {
  id: number;
  description: string;
  userName: string;
  userId:number,
  state: string;
  createdAt?: string;
};

type CreateComplaint = {
  
  description: string;
  userName: string;
  userId:number,
  state: string;
  createdAt?: string;
};




type ComplainContextType = {
  complaints: Complaint[];
  loader: boolean;

  fetchComplaints: () => Promise<void>;
  deleteComplaints: (id: number) => Promise<void>;
  updateComplaints: (id: number, data: Complaint) => Promise<void>;
  createComplaints: (data: CreateComplaint) => Promise<any>;
};

export const ComplaintContext = createContext<ComplainContextType | null>(null);

export const ComplaintContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [loader, setLoader] = useState(false);
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  const fetchComplaints = async () => {
    setLoader(true);
    try {
      const res = await api.get("/Complaints");
      setComplaints(res.data); 
    } catch (err) {
      console.log(err);
    } finally {
      setLoader(false);
    }
  };

  const deleteComplaints = async (id: number) => {
    await api.delete(`/Complaints/${id}`);
    fetchComplaints();
  };

  const updateComplaints = async (id: number, data: Complaint) => {
    await api.put(`/Complaints/${id}`, data);
    fetchComplaints();
  };

  const createComplaints = async (data: CreateComplaint) => {
    await api.post("/Complaints", data);
    fetchComplaints();
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <ComplaintContext.Provider
      value={{
        complaints,
        loader,
        fetchComplaints,
        deleteComplaints,
        updateComplaints,
        createComplaints,
      }}
    >
      {children} 
    </ComplaintContext.Provider>
  );
};