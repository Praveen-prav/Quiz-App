import React from "react";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./components/Login.js";
import SignUp from "./components/Signup.js";
import Admin from "./components/admin.js";
import Home from "./components/Home.js";
import Quiz from "./components/Quiz.js";

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/sign-up" element={<SignUp/>}/>
      <Route path="/admin" element={<Admin/>}/>
      <Route path="/home" element={<Home/>}/>
      <Route path="/quiz" element={<Quiz/>}/>
    </Routes>
  </Router>
);

export default App;
