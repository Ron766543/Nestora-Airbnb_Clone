import React from "react";
// import { Route, Routes } from 'react-router-dom'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const App = () => {
  return (
    <div className="flex flex-col h-screen bg-slate-200">
      <Navbar />
      <Hero/>

      {/* <Routes>
        <Route path='/' element={<Home/>} />
      </Routes> */}
    </div>
  );
};

export default App;
