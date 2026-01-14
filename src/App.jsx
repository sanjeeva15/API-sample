import React from "react";
import GetPost from "./components/GetPost";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreatePost from "./components/CreatePost";
import PutPost from "./components/PutPost";
import TryDemo from "./components/TryDemo";
import StepperForm from "./components/StepperForm";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<GetPost />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/update-post" element={<PutPost />} />
          <Route path="/try" element={<TryDemo />} />
          <Route path="/step" element={<StepperForm />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
