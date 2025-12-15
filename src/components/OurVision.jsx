import React from 'react'
import { Link } from 'react-router-dom'

export default function OurVision() {
return (
    <div className="bg-dark text-start py-5  ">
      <h5
        className="text-white "
        style={{ marginTop: "30px" ,  letterSpacing: "10px" ,paddingLeft:"200px" }}
       
      >
      OUR VISION
      </h5>
       <h3 className="text-white display-6 fw-bold" style={{paddingLeft:"200px" }}>To see people passionately <br/>
devoted to God.</h3>

    
      <div className="d-flex align-items-center mt-4 "  style={{ marginBottom: "150px" ,paddingLeft:"200px" }}>
        <Link
          className="btn square-pill px-3 py-1 ms-3 btn-white text-white" 
           style={{ backgroundColor: "#815a42ff", 
    color: "white", borderRadius: "5px" }}
        >
          Plan A Visit
        </Link>
        <span className="text-white ms-3">Get Connected</span>
      </div>
    </div>
  )
}
