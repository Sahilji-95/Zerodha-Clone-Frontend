import { Link } from "react-router-dom";

function RighSection({ imageUrl, productName, productDisc, learnMore }) {
  return (
    <div className="container p-5">
      <div className="row">
        <div
          className="col-5"
          style={{ marginTop: "5rem", paddingLeft: "2rem" }}
        >
          <h1>{productName}</h1>
          <p className="text-muted lh-lg mt-5">{productDisc}</p>
          <Link to={learnMore} style={{ textDecoration: "none" }}>
            Learn More <i class="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
        <div className="col-1"></div>
        <div className="col-6 text-center">
          <img src={imageUrl} alt="Product" />
        </div>
      </div>
    </div>
  );
}

export default RighSection;
