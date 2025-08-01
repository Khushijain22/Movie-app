import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from "./component/Home";
import Navbar from "./component/Navbar";
import Single from "./component/Single";
import './App.css';

const App = () => {
  const url = " http://www.omdbapi.com/?i=tt3896198&apikey=9c4fef30";
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/Single/:id" element={<Single />}>

        </Route>

      </Routes>

    </Router>

  )
};
export default App;