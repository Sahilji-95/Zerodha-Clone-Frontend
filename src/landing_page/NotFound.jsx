import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">404 Page not Found</h1>
        <p>Sorry, the page you are looking for Dose not exist.</p>
        <Link
          className="p-2 fs-5 btn btn-primary"
          style={{ width: "20%", margin: "0 auto" }}
          to="/"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
