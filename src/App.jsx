import { useState } from 'react'
import './App.css'
// import Home from './Components/Home'
import { Route, Router, Routes } from 'react-router-dom'
// import Services from './Components/Services'
import WhyFstandard from './Components/WhyFstandard'
import OurApp from './Components/OurApp'
import Blog from './Components/Blog'
import Navbar from './Components/Navbar'
// import Company from './Components/Company'
import PostBlog from './Components/PostBlog'
import ContactPage from './Components/Contact'
import Footer from './Components/Footer'
import StatsPage from './Components/StatsPage'
import Home from './Components/Home/Home'
import WhySDUtiliy from './Components/Why SD Utility/WhySDUtiliy'
import Services from './Components/Services/Services'
import Company from './Components/Company/Company'

function App() {
 

  return (
    <>
    <Navbar/> 
      <Routes>
        {/* <Route path="/" element={<Home />} /> */}
        <Route path="/" element={<Home />} /> 
        <Route path="/services" element={<Services />} /> 
        <Route path="/whyFstandard" element={<WhyFstandard />} /> 
        <Route path="/whyFstandard" element={<WhySDUtiliy />} /> 
        <Route path="/ourApp" element={<OurApp />} /> 
        <Route path="/company" element={<Company />} /> 
        <Route path="/blog" element={<Blog />} /> 
        <Route path="/post" element={<PostBlog />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/stats" element={<StatsPage />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
