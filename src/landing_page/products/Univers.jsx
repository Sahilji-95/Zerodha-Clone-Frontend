import UniversPart from "./UniversPart";
import { Link } from "react-router-dom";

function Univers() {
  return (
    <div className="container p-5 mt-5">
      <div className="row text-center">
        <div className="col">
          <h4>
            Want to know more about our technology stack? Check out the{" "}
            <Link to="" style={{ textDecoration: "none" }}>
              Zerodha.tech
            </Link>{" "}
            blog.
          </h4>
          <h3 className="mt-5 mb-3">The Zerodha Universe</h3>
          <p className="text-muted">
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
          <div className="row mt-5">
            <div className="col-4">
              <UniversPart
                imageUrl="media/images/zerodhaFundhouse.png"
                description="Our asset management venture
                      that is creating simple and transparent index
                      funds to help you save for your goals.
                      "
              />
            </div>
            <div className="col-4">
              <UniversPart
                imageUrl="media/images/sensibullLogo.svg"
                description="Options trading platform that lets you
                 create strategies, analyze positions, and examine
                 data points like open interest, FII/DII, and more. "
              />
            </div>
            <div className="col-4">
              <UniversPart
                imageUrl="media/images/tijori.svg"
                description="Investment research platform
                 that offers detailed insights on stocks,
                 sectors, supply chains, and more."
              />
            </div>
          </div>
          <div className="row">
            <div className="col-4">
              <UniversPart
                imageUrl="media/images/streakLogo.png"
                description="Systematic trading platform
                that allows you to create and backtest stratigies without coding."
              />
            </div>
            <div className="col-4">
              <UniversPart
                imageUrl="media/images/smallcaseLogo.png"
                description="Thematic investing platform
                 that helps you invest in diversified
                 baskets of stocks on ETFs. "
              />
            </div>
            <div className="col-4">
              <UniversPart
                imageUrl="media/images/dittoLogo.png"
                description="Personalized advice on life
                 and health insurance. No spam
                 and no mis-selling."
              />
            </div>
          </div>
        </div>
      </div>
      <div className="row text-center mt-5 mb-5">
        <Link
          to="/signup"
          className="p-2 fs-5 btn btn-primary"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Sign up for free
        </Link>
      </div>
    </div>
  );
}

export default Univers;
