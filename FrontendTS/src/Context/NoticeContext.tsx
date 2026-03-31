import { createContext, useEffect, useState } from "react";
import api from "../api/axios";

type NoticeType ={
    id ?: number,
    title:string,
    description:string,
    createdBy?:string,
    createdAt?:Date
}

type NoticeContextType ={
    notices:NoticeType[];
    loader:boolean;

    fetchNotice :()=>Promise<void>;
    deleteNotice : (id:number) => Promise<void>;
    updateNotice : (id:number, data:NoticeType) => Promise<void>;
    createNotice : (notice:NoticeType) => Promise<void>;
}

export const NoticeContext = createContext<NoticeContextType | null>(null);

export const NoticeContextProvider = ({children}:{children:React.ReactNode}) =>{
    const [loader, setLoader] = useState(false);
    const [notices, setNotices] = useState<NoticeType[]>([]);

    const fetchNotice = async () =>{
        setLoader(true);
        try {
            await new Promise((resolve) => setTimeout(resolve, 500));
            const res = await api.get("/Notice");
            setNotices(res.data.value);
            console.log(res.data.value);
        } catch (err) {
            console.log(err);
        }
        finally{
            setLoader(false);
        }
    }

    const deleteNotice = async (id:number) =>{
        
        await api.delete(`/Notice/${id}`);
        fetchNotice();
    }

    const updateNotice = async (id:number, data:NoticeType) =>{
        await api.put(`/Notice/${id}`, data);
        fetchNotice();
    }

    const createNotice = async (notice:NoticeType) =>{
        await api.post("/Notice", notice);
        fetchNotice();

    }

    useEffect(() => {
        fetchNotice();
    }, []);

    return(
        <NoticeContext.Provider value={{notices, loader, fetchNotice, deleteNotice, updateNotice, createNotice}}>
            {children}
        </NoticeContext.Provider>
    )
}

