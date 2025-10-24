import React from 'react'

export default function Footer() {
  return <>
<footer
  className="footer text-center text-white d-flex flex-column justify-content-center"
  style={{
    backgroundColor: '#2C3E50',
    minHeight: '50vh',
  }}
>
  <div className="container py-5">
    <div className="row">
      {/* Location */}
      <div className="col-md-4 mb-4 mb-md-0">
        <h2 className="text-uppercase fw-bold mb-3">LOCATION</h2>
        <p className="mb-0">2215 John Daniel Drive</p>
        <p>Clark, MO 65243</p>
      </div>

      {/* Around the Web */}
      <div className="col-md-4 mb-4 mb-md-0">
        <h2 className="text-uppercase fw-bold mb-3">AROUND THE WEB</h2>
        <div className="d-flex justify-content-center gap-3">
          <a className="btn btn-outline-light btn-social rounded-circle" href="#!">
           
            <i className="fab fa-facebook-f"></i>
          </a>
          <a className="btn btn-outline-light btn-social rounded-circle" href="#!">
            <i className="fab fa-twitter"></i>
          </a>
          <a className="btn btn-outline-light btn-social rounded-circle" href="#!">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a className="btn btn-outline-light btn-social rounded-circle" href="#!">
            <i className="fab fa-dribbble"></i>
          </a>
        </div>
      </div>

      {/* About */}
      <div className="col-md-4">
        <h2 className="text-uppercase fw-bold mb-3">ABOUT FREELANCER</h2>
        <p className="mb-0">
          Freelance is a free to use, licensed Bootstrap theme
          <br /> created by Route
        </p>
      </div>
    </div>
  </div>

  <div className="py-3 w-100" style={{
     backgroundColor: '#1A252F',
     height:'100px'

      }}>
    <p className='m-3'>Copyright © Your Website 2021</p>
  </div>
</footer>


  
  </>
}
