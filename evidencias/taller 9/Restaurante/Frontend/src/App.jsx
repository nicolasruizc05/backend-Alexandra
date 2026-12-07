import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Comidas from './pages/Comidas'
import Register from './pages/Register'

function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path="/comidas" element={<Comidas />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
    
)}

export default App
