import { Link } from "react-router-dom";

function Hero() {
  return (
    <>
      <div className="container p-5 mt-5 border-bottom">
        <div className="row">
          <div className="col text-center">
            <h1 className="taxt-muted fs-2">Zerodha Products</h1>
            <p className="taxt-muted fs-3">
              Sleek, modern, and intuitive trading platforms
            </p>
            <p className="text-muted">
              {" "}
              Check out our{" "}
              <Link to="/" style={{ textDecoration: "none" }}>
                investment offerings <i class="fa-solid fa-arrow-right"></i>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
