import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Reservation from './pages/Reservation.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import Services from './pages/Services.jsx'
import ServicesDetails from './pages/ServicesDetails.jsx'
import AppBar from './components/AppBar.jsx'

const App = () => {
  return (
    <BrowserRouter>
    <AppBar />
      <Routes>
        <Route path='/' element= {<Reservation />} />
        <Route path='/contact' element= {<Contact />} />
        <Route path='/services' element= {<Services />} />
        <Route path='/services/:id' element= {<ServicesDetails/>}/>
        <Route path={"*"} element={<NotFound/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App