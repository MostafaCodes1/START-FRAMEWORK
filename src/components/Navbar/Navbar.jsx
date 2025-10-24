import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return <>
<nav className="navbar navbar-expand-lg bg-nav text-uppercase fixed-top mb-4  " id="mainNav">
  <div className="container">
    <NavLink className="navbar-brand fw-bold text-white" to={''} >START FRAMEWORK</NavLink>
    <button className="navbar-toggler text-uppercase font-weight-bold bg-primary text-white rounded" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation">
      Menu
      <i className="fas fa-bars" />
    </button>
    <div className="collapse navbar-collapse" id="navbarResponsive">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item mx-0 mx-lg-1">
          <NavLink className="nav-link py-3 px-0  px-lg-3 rounded text-white fw-bold" to={'about'}>ABOUT</NavLink>
        </li>
        <li className="nav-item mx-0 mx-lg-1">
          <NavLink className="nav-link py-3 px-0 px-lg-3 rounded text-white fw-bold" to={'portfolio'}>PORTFOLIO</NavLink>
        </li>
        <li className="nav-item mx-0 mx-lg-1">
          <NavLink className="nav-link py-3 px-0 px-lg-3 rounded text-white fw-bold"to={'contact'}>CONTACT</NavLink>
        </li>
      </ul>
    </div>
  </div>
</nav>


  </>
}
