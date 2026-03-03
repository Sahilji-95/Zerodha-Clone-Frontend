import { Link } from "react-router-dom";

function Education() {
  return (
    <>
      <div className="container p-5 mt-5">
        <div className="row">
          <div className="col-6">
            <img src="/media/images/education.svg" alt="Education images" />
          </div>
          <div className="col-6 mt-5">
            <h1 className="fw-light">Free and open market education</h1>
            <p className="text-muted mt-4">
              Varsity, the largest online stock market education book in the
              world covering everything from the basics to advanced trading.
            </p>
            <Link to="/pricing" style={{ textDecoration: "none" }}>
              See pricing <i class="fa-solid fa-arrow-right"></i>
            </Link>
            <p className="text-muted mt-4">
              TradingQ&A, the most active trading and investment community in
              India for all your market related queries.
            </p>
            <Link to="/pricing" style={{ textDecoration: "none" }}>
              See pricing <i class="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Education;
