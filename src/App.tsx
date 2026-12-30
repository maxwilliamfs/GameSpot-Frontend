import Login from './pages/user/login/Login'
import Home from './pages/home/Home'
import Navbar from './components/Navbar/Navbar'
import Register from './pages/user/register/Register'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/register' element={<Register/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
