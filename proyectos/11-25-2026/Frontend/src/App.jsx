import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import TablaRoles from './components/roles/TablaRoles'
import TablaUsuarios from './components/usuarios/TablaUsuarios'
function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={TablaUsuarios}></Route>
          <Route path='/roles' element={TablaRoles}></Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App
