import React from 'react'
import { Link } from 'react-router-dom'
import icon from "../../public/assets/icons/navicon2.png"


export default function Navbar() {


  return <>

    {/* <nav className="navbar navbar-expand-lg  w-100  bg-white  ">
      <div className="container-fluid">
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="d-flex justify-content-between  px-5   collapse navbar-collapse    justify-content-between" id="navbarNavAltMarkup">
          <div className="icon w-25"> 
            <img className='  ' src={icon} alt="" />

            </div>
          <div className="navbar-nav  w-25  d-flex justify-content-center ">
            <Link className="nav-link active" aria-current="page" to="/home"><span>Home</span></Link>
            <Link className="nav-link active ms-2 " aria-current="page" to="/allproducts"> <span>Products</span></Link>
          </div>
        </div>
       
           
      </div>
    </nav> */}

    {/* ************************************** */}


    <nav className="navbar navbar-expand-lg navbar-light bg-white  shadow-sm">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/home">
          <img
            src={icon}
            alt="Logo"
            className="navbar-logo"
          />
        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse    justify-content-between    " id="navbarNav" >

          <ul className="navbar-nav gap-lg-4  ms-5  ">

            <li className="nav-item">
              <Link className="nav-link" to="/home">
                <span className='fs-5'>Home</span>
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/allproducts">
                <span className='fs-5'>Products</span>
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/allcategories">
                <span className='fs-5'>Categories</span>
              </Link>
            </li>

          </ul>

 <ul className="navbar-nav gap-lg-4  ms-5  ">

            <li className="nav-item">
                <p className='fs-4 nav-icons mb-0 fw-bold' >f</p>
            </li>

            <li className="nav-item">             
                <p className='fs-4 nav-icons mb-0 fw-bold' >𝕏</p>             
            </li>

            <li className="nav-item">          
                <p className='fs-4 nav-icons mb-0 fw-bold' >in</p>
            </li>

            <li className="nav-item">       
                 <p className='fs-4 nav-icons mb-0 fw-bold' >◎</p>
            </li>

          </ul>
     

          {/* <div className=" w-25 d-flex justify-content-end">
            <div className="nav-icons w-50  d-flex justify-content-between align-items-center  ">
              <p className='fs-4 mb-0 fw-bold' >f</p>
              <p className='fs-4 mb-0 fw-bold' >𝕏</p>
              <p className='fs-4 mb-0 fw-bold' >in</p>
              <p className='fs-4 mb-0 fw-bold' >◎</p>
            </div>
           
          </div> */}

        </div>

      </div>
    </nav>

  </>
}
