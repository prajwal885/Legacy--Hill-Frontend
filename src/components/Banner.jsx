import { Link } from "react-router-dom";

export default function Banner() {
  return (
    <div className="bg-dark text-start py-5 px-5">
      <h1
        className="text-white display-4 fw-bold"
        style={{ marginTop: "130px" }}
      >
        Building Legacies of Faith.
      </h1>
      <h3 className="text-white">Welcome to Legacy Hills Church</h3>

    
      <div className="d-flex align-items-center mt-4 "  style={{ marginBottom: "150px" }}>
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
  );
}
