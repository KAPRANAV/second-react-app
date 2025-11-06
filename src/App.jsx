import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Header.jsx'
import Home from './Home'
import About from './About'
import Features from './Features'
import Contact from './Contact'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/features' element={<Features />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
