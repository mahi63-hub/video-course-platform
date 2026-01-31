import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/homePage.jsx'
import './pages/Stylings.css'
import CourseDetails from './pages/CourseDetails.jsx' 
import CourseVedio from './pages/CourseVedio.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/courses/:courseId' element={<CourseDetails />} />
          <Route path='/courses/:courseId/lessons/:lessonId' element={<CourseVedio />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
