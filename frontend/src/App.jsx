// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './assets/css/App.css'
import Home from './assets/pages/Home'
import Favorites from './assets/pages/Favorites'
import { Routes, Route} from 'react-router-dom'
import NavBar from './assets/components/NavBar'
import { MovieProvider } from './assets/contexts/MovieContext'

function App() {
  
  return (
    <MovieProvider>
      <NavBar/>
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/favorites' element={<Favorites/>}/>
        </Routes>
      </main>
      
    </MovieProvider>
  )
} 

export default App
