import { Link } from "react-router-dom";

function Hero() {
  return ( 
    <div>
      <div className="container-fluid spacing mb-5">
        <div className="row text-center">
          <img src='/media/images/homeHero.png' alt="Home Hero Image" className="mb-5"/>
          <h2 className="mt-5 fs-2 text-muted"> Invest in everything </h2>
          <p>Online platform to invest in stocks, derivatives, mutual funds, and more</p>
          <Link to="/signup" className="p-2 btn btn-primary fs-6 mb-5"style={{width:"20%", margin:"0 auto"}}>Signup Now</Link>
        </div>
      </div>
    </div>
   );
}

export default Hero;