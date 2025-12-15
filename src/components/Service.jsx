import React from 'react';
import { Link } from "react-router-dom";



export default function Service() {
  return (
   
    <div className="container py-5">

      <div className="row">

        {/* LEFT SIDE – Your existing content */}
        <div className="col-md-6">
          <h5
            className="text-black"
            style={{ marginTop: "30px", letterSpacing: "10px" }}
          >
            SERVICE DETAILS
          </h5>

          <h3 className="text-black display-6 fw-bold">
            Attend a Sunday <br /> Service
          </h3>

          <p className="text-black">
            Whether you’re single or married, older or younger...<br />
            (your text continues here)
          </p>

          <p className="text-black">
            Children's ministry is available from birth - 12 years old.
          </p>

          <div className="d-flex align-items-center mt-4">
            <Link     className="btn square-pill px-3 py-1 ms-3 btn-white text-white" 
           style={{ backgroundColor: "#815a42ff", 
    color: "white", borderRadius: "5px" }}>
              About Us
            </Link>

            <span className="text-black ms-3 fw-bold">Get Connected</span>
          </div>
        </div>

       
<div className="col-md-6 d-flex justify-content-end mt-5 gap-3">
          <div className="card mb-3" style={{ width: "18rem" }}>
            <div className="text-center pt-5 pb-3">
                <img className="img-fluid"   style={{ width: "20px", height: "20px" }} src='https://cdn.pixabay.com/photo/2014/04/03/00/38/clock-308938_640.png' alt=''/>
              <h5 className="  display-7 fw-bold text-center pt-3">10am</h5>
              <p className="card-text text-center ">
                Every Sunday
              </p>
            </div>
          </div>

          <div className="card" style={{ width: "18rem" }}>
            <div className="text-center pt-5 pb-3">
                <img className="img-fluid"   style={{ width: "50px", height: "50px" }}src='https://media.istockphoto.com/id/2186454891/vector/church-easter-icon-illustration.jpg?s=612x612&w=0&k=20&c=w0yh3tiRINxyVus9A_FiYpuzRHIBCE4Hy9jFym5R2w8=' alt=""/>
              <h5 className="display-7  fw-bold text-center ">Legacy Campus</h5>
              <p className="card-text text-center">
          10035 S Peoria St Lone <br/>Tree CO 80134
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
   
  );
}
