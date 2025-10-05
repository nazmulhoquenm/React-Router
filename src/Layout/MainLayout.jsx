import React from 'react'
import Navbar from '../component/Navbar'
import Footer from '../component/Footer'
import { Outlet } from 'react-router'

const MainLayout = () => {
  return (
    <div>MainLayout
        <Outlet/>


<Navbar/>
<Footer/>

    </div>
  )
}

export default MainLayout