import { Link } from "react-router-dom";

function State() {
  return (
    <>
      <div className="container p-5">
        <div className="row">
          <div className="col-6 ">
            <h1 className="fw-light">Trust with confidence</h1>
            <div className="mt-5 fw-light">
              <h2 className="fw-light">Customer-first always</h2>
              <p>
                That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh
                crores of equity investments, making us India’s largest broker;
                contributing to 15% of daily retail exchange volumes in India.
              </p>
            </div>
            <div className="mt-4 fw-light">
              <h2 className="fw-light">No spam or gimmicks</h2>
              <p>
                No gimmicks, spam, "gamification", or annoying push
                notifications. High quality apps that you use at your pace, the
                way you like. Our philosophies.
              </p>
            </div>
            <div className="mt-4 fw-light">
              <h2 className="fw-light">The Zerodha universe</h2>
              <p>
                Not just an app, but a whole ecosystem. Our investments in 30+
                fintech startups offer you tailored services specific to your
                needs.
              </p>
            </div>
            <div className="mt-4 fw-light">
              <h2 className="fw-light">Do better with money</h2>
              <p>
                With initiatives like Nudge and Kill Switch, we don't just
                facilitate transactions, but actively help you do better with
                your money.
              </p>
            </div>
          </div>
          <div className="col-6">
            <img
              src="/media/images/ecosystem.png"
              alt="Ecosystem"
              style={{ width: "90%" }}
            />
            <div className="text-center">
              <Link
                to="/products"
                style={{ textDecoration: "none" }}
                className="mx-5"
              >
                Explore our products <i class="fa-solid fa-arrow-right"></i>
              </Link>
              <Link to="/" style={{ textDecoration: "none" }}>
                Try Kite demo <i class="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default State;
