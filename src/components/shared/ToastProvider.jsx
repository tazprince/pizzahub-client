"use client";

import { Toaster } from "react-hot-toast";

const ToastProvider = () => {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          borderRadius: "12px",
          background: "#29211d",
          color: "#fffaf2",
          fontSize: "14px",
        },
        success: {
          iconTheme: {
            primary: "#e74725",
            secondary: "#fff",
          },
        },
      }}
    />
  );
};

export default ToastProvider;