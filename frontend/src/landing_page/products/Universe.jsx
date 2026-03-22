import { Link } from "react-router-dom";

function Universe() {
  return ( 
    <div className="container-fluid mt-5 spacing">
      
      {/* Heading */}
      <div className="row text-muted text-center p-3 p-md-5">
        <h2 className="fs-3">The Zerodha Universe</h2>
        <p className="mt-3" style={{ fontSize: "17px" }}>
          Extend your trading and investment experience even further with our partner platforms
        </p>
      </div>

      {/* Partner grid */}
      <div className="row text-center">

        {/* Column 1 */}
        <div className="col-12 col-md-4 p-4">
          <a href="" style={{ textDecoration: "none" }}>
            <img src="/media/images/zerodhaFundhouse.png" alt="Zerodha Fund House" className="img-fluid w-50"/>
            <p className="text-muted mt-3" style={{ fontSize: "13px" }}>
              Our asset management venture<br/>
              that is creating simple and transparent index<br/>
              funds to help you save for your goals.
            </p>
          </a>

          <a href="" style={{ textDecoration: "none" }}>
            <img src="/media/images/streakLogo.png" className="img-fluid w-50 mt-4 mt-md-5" alt="Streak Logo"/>
            <p className="text-muted mt-3" style={{ fontSize: "13px" }}>
              Systematic trading platform<br/>
              that allows you to create and backtest<br/>
              strategies without coding.
            </p>
          </a>
        </div>

        {/* Column 2 */}
        <div className="col-12 col-md-4 p-4">
          <a href="" style={{ textDecoration: "none" }}>
            <img src="/media/images/sensibullLogo.svg" alt="Sensibull Logo" className="img-fluid w-50"/>
            <p className="text-muted mt-3" style={{ fontSize: "13px" }}>
              Options trading platform that lets you<br/>
              create strategies, analyze positions, and examine<br/>
              data points like open interest, FII/DII, and more.
            </p>
          </a>

          <a href="" style={{ textDecoration: "none" }}>
            <img src="/media/images/smallcaseLogo.png" alt="Small Case Logo" className="img-fluid w-50 mt-4 mt-md-5"/>
            <p className="text-muted mt-3" style={{ fontSize: "13px" }}>
              Thematic investing platform<br/>
              that helps you to invest in diversified<br/>
              baskets of stocks on ETFs.
            </p>
          </a>
        </div>

        {/* Column 3 */}
        <div className="col-12 col-md-4 p-4">
          <a href="" style={{ textDecoration: "none" }}>
            <img src="/media/images/tijori.svg" alt="Tijori Logo" className="img-fluid w-50"/>
            <p className="text-muted mt-3" style={{ fontSize: "13px" }}>
              Investment research platforms<br/>
              that offers detailed insights on stocks,<br/>
              sectors, supply chains, and more.
            </p>
          </a>

          <a href="" style={{ textDecoration: "none" }}>
            <img src="/media/images/dittoLogo.png" className="img-fluid w-50 mt-4 mt-md-5" alt="Ditto Logo"/>
            <p className="text-muted mt-3" style={{ fontSize: "13px" }}>
              Personalized advice on life<br/>
              and health insurance. No spam<br/>
              and no mis-selling.
            </p>
          </a>
        </div>

      </div>

      {/* Button */}
      <div className="text-center mt-4 mb-5">
        <Link to="/signup" className="btn btn-primary px-4 py-2 fs-6">
          Sign up now
        </Link>
      </div>

    </div>
  );
}

export default Universe;
