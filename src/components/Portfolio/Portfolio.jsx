import React from 'react';
import img2 from '../../assets/app2.png';
import img3 from '../../assets/app3.png';
import img4 from '../../assets/app4.png';

export default function Portfolio() {
  return (
    <>
      <section id="portfolio" className="py-5 mt-5 text-center">
        <div className="container">
          {/* العنوان */}
          <h2 className="text-uppercase fw-bold fs-1 text-dark mb-3">
            Portfolio Component
          </h2>

          {/* النجمة والخط */}
          <div className="d-flex align-items-center justify-content-center mb-4">
            <div className="bg-dark" style={{ width: 100, height: 3 }} />
            <i className="fas fa-star mx-3 text-dark" />
            <div className="bg-dark" style={{ width: 100, height: 3 }} />
          </div>

          {/* الصور */}
          <div className="row g-4">
            {[img2, img3, img4, img2, img3, img4].map((img, index) => (
              <div className="col-md-4" key={index}>
                <div className="position-relative portfolio-item overflow-hidden rounded-3">
                  <img
                    src={img}
                    className="w-100 rounded-3"
                    alt={`portfolio-${index}`}
                  />

                  {/* الطبقة الخضراء وعلامة + */}
                  <div className="overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
                    <i className="fas fa-plus fa-3x text-white"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
