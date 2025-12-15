import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-dark">
  <div className="container-fluid">
    <Link to="/" className="navbar-brand">
  <img
    src="https://media.thechurchcoassets.com/accounts/1162/d0a24688-ba31-4c80-b09d-f064a7055689-./LHC%20White%20Logo%20(1)__largepreview__.webp"
    alt="Logo"
 
    style={{ height: "60px"}}
  />
</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto px-4">
        <li className="nav-item me-4">
          <Link className="nav-link active" aria-current="page"to="/" style={{ color: "white" }}>Home</Link>
        </li>
        <li className="nav-item me-4">
          <Link className="nav-link" to="/about"  style={{ color: "white" }}>About</Link>
        </li>
        <li className="nav-item me-4">
          <Link className="nav-link" to="/ministries"  style={{ color: "white" }}>Ministries</Link>
        </li>
        <li className="nav-item me-4">
          <Link className="nav-link" to="/connect"  style={{ color: "white" }}>Connect</Link>
        </li>
        <li className="nav-item me-4">
          <Link className="nav-link" to="/event"  style={{ color: "white" }}>Event</Link>
        </li>
        <li className="nav-item me-4">
          <Link className="nav-link" to="/give"  style={{ color: "white" }}>Give</Link>
        </li>
        <Link className="btn  btn-outline-white text-white square-pill px-3 py-0.5 ms-3  ">
  New Here?
</Link>
    

      </ul>
    </div>
  </div>
</nav>
    </div>
  )
}
