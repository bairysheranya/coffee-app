// src/App.jsx
// Root application component — sets up providers and routing

import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";

function App() {
  return (
    <>
      {/* Global toast notification system */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          // Default styles for all toasts
          style: {
            background: "#2d1500",
            color: "#fef9ec",
            border: "1px solid rgba(150, 73, 19, 0.4)",
            fontFamily: "'Lato', sans-serif",
            fontSize: "14px",
            borderRadius: "12px",
          },
          // Success toast (green tint)
          success: {
            iconTheme: {
              primary: "#86efac",
              secondary: "#2d1500",
            },
          },
          // Error toast (red tint)
          error: {
            iconTheme: {
              primary: "#fca5a5",
              secondary: "#2d1500",
            },
          },
          duration: 3000,
        }}
      />

      {/* Main App */}
      <Home />
    </>
  );
}

export default App;
