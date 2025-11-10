import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./Layout";
import { Hero } from "./Hero";
import { Ambassadors } from "./Ambassadors";
import { AboutUs } from "./AboutUs";
import { Event } from "./Event";
import './App.css'
function App(){
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<Hero />} />
          <Route path="home" element={<Hero/>}/>
          <Route path="ambassadors" element={<Ambassadors/>}/>
          <Route path="about" element={<AboutUs/>}/>
          <Route path="event" element ={<Event/>}/>
        </Route>
      </Routes>
    </Router>
    
  )
}
export default App;