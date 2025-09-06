import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import Navbar from './components/navigation/Navbar'
import Hero from './components/content/Hero'

function App() {

  return (
    <>
      <Navbar brandName={"OPUS"} middleLinks={
        [
          {"text": "Home","heref": "./"},
          {"text": "About","href": "./about"},
          {"text": "Blogs","href": "./blogs"},
          {"text": "Search","href": "./search"},

        ]}
        secondaryLink={{"text": "Login", "href": "./login"}}
        primaryLink={{"text": "Sign Up", "href": "./signup"}}
      />
      
      <Hero 
        heroTitle={"Lessons, Letters, and Life"}
        heroSubText={"A personal collection of insights, sermons, and heartfelt reflections—shared to inspire, encourage, and connect."}
        ctaText={"Explore My Journey"}
      />
    </>
  )
}

export default App
