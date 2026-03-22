import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <div className="container-fluid p-5 mb-5">
        <div className="row text-center">
          <h2 className="mt-5 mb-4 fs-2 text-muted"> 404 Not Found </h2>
          <p className="mb-4">
            Sorry, the page you are looking for doesnot exist.
          </p>
          <Link to="/">
            <button
              className="p-2 btn btn-primary fs-6 mb-5"
              style={{ width: "20%", margin: "0 auto" }}
            >
              Go Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
