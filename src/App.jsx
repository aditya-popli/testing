import { useState } from 'react'
import Home from './pages/Home'
import { BrowserRouter } from "react-router-dom";
import VideoBackground from './components/VideoBG';
import Collections from './pages/Collection';
import ParallaxPages from './pages/ParallaxPages';
// import CustomPages from './pages/custompages';


function App() {

  return (
    <>
      <BrowserRouter>
        <VideoBackground />
        <Collections />
        <ParallaxPages />
        {/* <CustomPages /> */}
      </BrowserRouter>
    </>
  )
}

export default App
