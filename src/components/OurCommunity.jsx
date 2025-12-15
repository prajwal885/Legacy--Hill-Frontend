import React from "react";
import {Link} from "react-router-dom"

export default function OurCommunity() {
  return (
    <div className="container py-5">

      {/* SECTION TITLE (FULL WIDTH, TOP) */}
      <h4 className="mb-4" style={{ letterSpacing: "10px" }}>
        OUR COMMUNITY
      </h4>

      {/* MAIN ROW */}
      <div className="row">

        {/* LEFT SIDE — EXACT DATA */}
        <div className="col-md-6">
          <h1 className="fw-bold">
            Ways We Do Life <br /> Together.
          </h1>
        </div>

        {/* RIGHT SIDE — STACKED CONTENT */}
        <div className="col-md-6">

          <div className="mb-4 ">
    <Link to="/prayer" className="text-decoration-none text-dark">
  <h4 className="fw-bold mt-0 d-flex align-items-center gap-2">
    PRAYER <span>→</span>
  </h4>
</Link>

            <p>
              Experience the power of prayer with our trained prayer team,
              where we support and lift each other up in faith.
            </p>
          </div>

          <div className="mb-4">
             <Link to="/groups" className="text-decoration-none text-dark">
            <h4 className="fw-bold d-flex align-items-center gap-2">
              GROUPS <span>→</span>
            </h4>
            </Link>
            <p>
              Join a Group to connect, grow, and build lasting relationships
              within a supportive community.
            </p>
          </div>

          <div>
             <Link to="/serve" className="text-decoration-none text-dark">
            <h4 className="fw-bold d-flex align-items-center gap-2">
              SERVE <span>→</span>
            </h4>
            </Link>
            <p>
              Discover the joy of giving back, connecting with others, and
              growing in your faith through serving.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
