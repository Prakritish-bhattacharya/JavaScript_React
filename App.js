import React from "react";
import { createRoot } from "react-dom/client";

/**
 * App component
 */
const App = () => {
  return <h1>Hello React + Parcel 🚀</h1>;
};

// create React root
const root = createRoot(document.getElementById("root"));

// render React element
root.render(<App />);
