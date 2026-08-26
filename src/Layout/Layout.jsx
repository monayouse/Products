import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import ScrollToTop from '../Shared/Components/ScrollToTop'
import Footer from './Footer'

export default function Layout() {
  const location = useLocation()
  // const path = location.pathname

  
   
  return <>
  <ScrollToTop/>

 <div className='d-flex flex-column min-vh-100'>
   <Navbar />


    <Outlet />
 
 <Footer/>

  </div>
  
  </>
}
