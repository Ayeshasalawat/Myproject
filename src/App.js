import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyForm from "./components/Myform";
import SignupForm from "./components/SignupForm";
import Welcome from "./components/Welcome";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignupForm />} />
          <Route path="/Myform" element={<MyForm />} />
        <Route path="/Welcome" element={<Welcome />} />
      </Routes>
    </BrowserRouter>
  );
};
export default App;

