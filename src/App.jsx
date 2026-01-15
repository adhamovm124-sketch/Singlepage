
import './App.css'
import About from './page/About'
import Home from './page/Home'
import Contact from './page/Contact'
import Singlepage from './page/Singlepage'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='about' element={<About/>}/>
      <Route path='contact' element={<Contact/>}/>
      <Route path='/card/:id' element={<Singlepage/>}/>
    </Routes>
    </>
  )
}
import { Route, Routes } from 'react-router-dom'

export default App