import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import { RouterProvider } from 'react-router'
import Footer from './components/Footer/Footer'
import Portfolio from './components/Portfolio/Portfolio'
const x = createBrowserRouter([
  {
    path: '',
    element: <Layout />,
    children: [
      { index:true, element: <Home/> },
      { path: 'home', element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'portfolio', element: <Portfolio /> },
      { path: 'contact', element: <Contact /> },
     

    ],
  },
]);

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
 <RouterProvider router={x}></RouterProvider>
    </>
  )
}

export default App
