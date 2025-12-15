import React from "react";

export default function CurrentSeries() {
  return (
    <div
      className="position-relative"
      style={{ width: "100%", height: "400px" }}
    >
      {/* Background Image */}
      <img
        src="https://cdn.pixabay.com/photo/2024/12/28/03/39/field-9295186_640.jpg"
        alt=""
        className="w-100 h-100"
        style={{ objectFit: "cover" }}
      />

    
   
      {/* Text Content */}
      <div
        className="position-absolute text-white ms-5"
        style={{
          top: "50%",
          left: "60px",
          transform: "translateY(-50%)",
        }}
      >
        <h4 style={{ letterSpacing: "10px" }}>CURRENT SERIES</h4>

        <h2 className="fw-bold mt-2">More Than Enough</h2>

        <button
          className="btn square-pill"
          style={{
            backgroundColor: "#815a42",
            color: "white",
            padding: "10px 26px",
            border: "none",
          }}
        >
          Watch the Sermons
        </button>
      </div>
    </div>
  );
}
