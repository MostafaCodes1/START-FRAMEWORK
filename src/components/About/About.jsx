import React from 'react'

export default function About() {
  return <>
 <section
  className="py-5 bg-main text-white text-center d-flex flex-column justify-content-center align-items-center"
  id="home"
  style={{ minHeight: '100vh' }}
>
  <div className="container">
    {/* العنوان */}
    <h1 className="fw-bold text-uppercase mb-4">ABOUT COMPONENT</h1>

    {/* النجمة والخطين */}
    <div className="d-flex align-items-center justify-content-center mb-4">
      <div className="bg-white" style={{ width: '100px', height: '3px' }}></div>
      <i className="fas fa-star mx-3 fs-4"></i>
      <div className="bg-white" style={{ width: '100px', height: '3px' }}></div>
    </div>

    {/* النصوص */}
    <div className="row justify-content-center">
      <div className="col-md-4">
        <p>
          Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
        </p>
      </div>
      <div className="col-md-4">
        <p>
          Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
        </p>
      </div>
    </div>
  </div>
</section>

  </>
}
