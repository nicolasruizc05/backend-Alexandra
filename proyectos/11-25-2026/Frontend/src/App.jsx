import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import TablaRoles from './components/roles/TablaRoles'
import TablaUsuarios from './components/usuarios/TablaUsuarios'
import Login from './components/Login/Login'
function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path='/usuarios' element={<TablaUsuarios></TablaUsuarios>}></Route>
          <Route path='/roles' element={<TablaRoles></TablaRoles>}></Route>
          <Route path='/' element={<Login></Login>}></Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App
