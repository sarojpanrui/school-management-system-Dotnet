import { createContext, useState, type ReactNode, useEffect } from "react";
import api from "../api/axios";
import { string } from "yup";

// User type
type UserType = {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  class: string;
  joinDate: string;
  salary: number;
  role: string;
   profileImage?: string;
};

type CreateUserType = {
  name: string;
  email: string;
  phone: string;
  password: string;
  class: string;
  joinDate: string;
  salary?: number;
  role: string;
};


type UserContextType = {
  users: UserType[];
  loader: boolean;
  fetchUsers: () => Promise<void>;
  deleteUser: (id: number) => Promise<void>;
  updateUser: (id: number, data: UserType) => Promise<void>;
  createUser: (user: CreateUserType) => Promise<void>;
  ferchUserById: () => Promise<any>;
  updatePassword: (id: number, password: string) => Promise<any>;
  currUser: UserType | null;

  uploadImage:(file:File)=>Promise<any>;
  updateProfileImage:(id: number, imageUrl: string) =>Promise<any>;
};

// Create context
export const UserContext = createContext<UserContextType | null>(null);

// Provider
export const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [loader, setLoader] = useState(false);
  const [users, setUsers] = useState<UserType[]>([]);
  const [currUser, setCurrUser] = useState<UserType | null>(null);

  const fetchUsers = async () => {
    setLoader(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const res = await api.get("/Users");
      setUsers(res.data.value);
    } catch (err) {
      console.log(err);
    } finally {
      setLoader(false);
    }
  };

  const ferchUserById = async () => {
    try {
      const stored = localStorage.getItem("user");
      const user = stored ? JSON.parse(stored) : null;

      const currid = user?.id;

      if (!currid) {
        console.log("No user ID found");
        return;
      }

      const res = await api.get(`/Users/${currid}`);

      setCurrUser(res.data.value);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteUser = async (id: number) => {
    await api.delete(`/Users/${id}`);
    await fetchUsers();
  };

  const updateUser = async (id: number, data: UserType) => {
    await api.put(`/Users/${id}`, data);
    await fetchUsers();
  };

  const createUser = async (user: CreateUserType) => {
    await api.post("/Users/adduser", user);
    await fetchUsers();
  };

  const updatePassword = async (id: number, password: string) => {
    return await api.put(
      // `/Users/updatePassword/${id}?password=${encodeURIComponent(password)}`,
      `https://localhost:7167/api/Users/updatePassword/${id}?password=${encodeURIComponent(password)}`,
    );
  };

 const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post("/Cloudinary/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data.imageUrl;
};

  const updateProfileImage = async (id: number, imageUrl: string) => {
    await api.put(
      `/Users/updateProfileImage/${id}?imageUrl=${encodeURIComponent(imageUrl)}`,
    );
  };

  useEffect(() => {
    fetchUsers();
    ferchUserById();
  }, [currUser?.id]);

  return (
    <UserContext.Provider
      value={{
        users,
        loader,
        fetchUsers,
        deleteUser,
        updateUser,
        createUser,
        ferchUserById,
        updatePassword,
        currUser,
        uploadImage,
        updateProfileImage
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
