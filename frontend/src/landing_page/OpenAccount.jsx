import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <div>
      <div className="container-fluid p-5 mb-5">
        <div className="row text-center">
          <h2 className="mt-5 fs-2 mb-4 text-muted"> Open a Zerodha account </h2>
          <p className="mb-4">
            Modern platforms and apps, &#8377;0 investments, and flat &#8377;20 intraday and F&O trades.
          </p>
          <Link to="/signup"
            className="p-2 btn btn-primary fs-6 mb-5"
            style={{ width: "20%", margin: "0 auto" }}
          >
            Sign Up Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OpenAccount;
