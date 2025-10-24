import React from 'react'

export default function Contact() {
  return <>
<section id="contact" className="py-5">
  <div className="container d-flex flex-column align-items-center justify-content-center" style={{minHeight: '100vh'}}>
    {/* العنوان */}
    <h2 className="text-uppercase fw-bold fs-1 text-dark mb-3">Contact Section</h2>
    {/* النجمة والخط */}
    <div className="d-flex align-items-center justify-content-center mb-4">
      <div className="bg-dark" style={{width: 100, height: 3}} />
      <i className="fas fa-star mx-3 text-dark" />
      <div className="bg-dark" style={{width: 100, height: 3}} />
    </div>
    {/* الفورم */}
    <form className="w-50">
      <div className="mb-4 position-relative">
        <label className="form-label position-absolute text-secondary" style={{top: '-10px', left: 0}}>userName</label>
        <input type="text" className="form-control border-0 border-bottom rounded-0 shadow-none" />
      </div>
      <div className="mb-4 position-relative">
        <label className="form-label position-absolute text-secondary" style={{top: '-10px', left: 0}}>userAge</label>
        <input type="number" className="form-control border-0 border-bottom rounded-0 shadow-none" />
      </div>
      <div className="mb-4 position-relative">
        <label className="form-label position-absolute text-secondary" style={{top: '-10px', left: 0}}>userEmail</label>
        <input type="email" className="form-control border-0 border-bottom rounded-0 shadow-none" />
      </div>
      <div className="mb-4 position-relative">
        <label className="form-label position-absolute text-secondary" style={{top: '-10px', left: 0}}>userPassword</label>
        <input type="password" className="form-control border-0 border-bottom rounded-0 shadow-none" />
      </div>
      <button type="submit" className="btn btn-success text-white">send Message</button>
    </form>
  </div>
</section>




  </>
}
