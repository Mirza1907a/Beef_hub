import { useState } from 'react'
import Header from './Components/Header'
import Modal from './Components/Modal'
import Herosection from './Components/Herosection'
import FirstSectionBar from './Components/FirstSectionBar'
import AboutUs from './Components/AboutUs'
import SecondSection from './Components/SecondSection'
import Information from './Components/Information'
import ThirdSection from './Components/ThirdSection'
import Footer from './Components/Footer'
import Contend from './Components/Contend'
import Testimonials from './Components/Testimonials'



function App() {

  return (
    <>
      <Header/>
      <Herosection/>
      <FirstSectionBar/>
      <AboutUs/>
      <SecondSection/>
      <Information/>
      <ThirdSection/>
      <Contend/>
     <Testimonials/>
      <Footer/>
      <Modal/>
    </>
  )
}

export default App
