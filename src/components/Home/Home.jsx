import React from 'react'
import img1 from  '../../assets/app1.svg'
export default function Home() {
  return <>
 <section className="py-5 bg-main text-white text-center" id="home">
  <div className="container d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
  <img src={img1} className='img-home mb-5' alt="" />
    <h1 className="fw-bold text-uppercase mb-3">START FRAMEWORK</h1>

    {/* الخط والنجمة في النص */}
    <div className="d-flex align-items-center justify-content-center mb-3">
      <div className="bg-white" style={{ width: '100px', height: '3px' }}></div>
      <i className="fas fa-star mx-3"></i>
      <div className="bg-white" style={{ width: '100px', height: '3px' }}></div>
    </div>

    <p className="fs-5 text-uppercase">Graphic Artist - Web Designer - Illustrator</p>
  </div>
</section>

  </>

}
