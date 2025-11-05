import { useState } from 'react'
import './App.css'
import Navbar from './components/Shared/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Shop from './pages/Shop/Shop'

function App() {
  const [count, setCount] = useState(0)

  return (
  <div>
 
  <BrowserRouter>
   <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="contact" element={<Contact />} />
       <Route path="shop" element={<Shop />} />
    </Routes>
  </BrowserRouter>,
  </div>
  )
}

export default App
