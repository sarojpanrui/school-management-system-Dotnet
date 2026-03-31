import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { UserContextProvider } from "./Context/UserContext.tsx";
import { NoticeContextProvider } from "./Context/NoticeContext.tsx";
import { ComplaintContextProvider } from "./Context/ComplaintContext.tsx";
import { ScheduleContextProvider } from "./Context/ScheduleContext.tsx";

createRoot(document.getElementById("root")!).render(
  <UserContextProvider>
    <NoticeContextProvider>
      <ComplaintContextProvider>
        <ScheduleContextProvider>
          <BrowserRouter>
            <App />
            <Toaster position="top-center" />
          </BrowserRouter>
        </ScheduleContextProvider>
      </ComplaintContextProvider>
    </NoticeContextProvider>
  </UserContextProvider>,
);
