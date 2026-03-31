import { createContext, useState, type ReactNode, useEffect } from "react";
import api from "../api/axios";

type scheduleType = {
  id: number;
  day: string;
  startTime: string;
  endTime: string;
  teacherId: number;
  teacherName: string;
  subject: string;
  std:string,
  section:string

};

type CreateSchedule = {
  day: string;
  startTime: string;
  endTime: string;
  teacherId: number;
  teacherName: string;
  subject: string;
  std: string;
  section: string;
};


type ScheduleContextType = {
  schedule: scheduleType[];
  loader: boolean;

  fetchSchedule: () => Promise<void>;
  createSchedule: (Schedule:CreateSchedule) => Promise<void>;
  deleteSchedule: (id: number) => Promise<void>;
  updateSchedule: (id: number, Schedule: CreateSchedule) => Promise<void>;
};

export const ScheduleContext = createContext<ScheduleContextType | null>(null);

export const ScheduleContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [loader, setLoader] = useState(false);
  const [schedule, setSchedule] = useState<scheduleType[]>([]);
  const fetchSchedule = async () => {
    setLoader(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const res = await api.get("/Schedule");
      setSchedule(res.data.value);
    } catch (err) {
      console.log(err);
    } finally {
      setLoader(false);
    }
  };

   const deleteSchedule = async (id: number) => {
    await api.delete(`/Schedule/${id}`);
    await fetchSchedule();
  };

  const updateSchedule = async (id: number, data: CreateSchedule) => {
    await api.put(`/Schedule/${id}`, data);
    await fetchSchedule();
  };

  const createSchedule = async (data: CreateSchedule) => {
    await api.post("/Schedule", data);
    await fetchSchedule();
  };

  useEffect(()=>{
    fetchSchedule();

  },[])

  return(
    <ScheduleContext.Provider 
    value={{
       schedule,loader,fetchSchedule,deleteSchedule,updateSchedule,createSchedule
    }}>
    {children}
    </ScheduleContext.Provider>
  );
};
