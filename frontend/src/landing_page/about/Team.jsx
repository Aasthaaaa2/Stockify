import React from 'react';

function Team() {
  return ( 
    <div className="container-fluid spacing">
      <div className="row p-3 mt-5 border-top">
        <h1 className="fs-3 text-center text-muted">People</h1>
      </div>
      <div className="row px-3 px-md-5 py-3 text-muted" style={{lineHeight:"1.8", fontSize:"1.1em"}}>
        <div className="col-12 col-md-6 text-center text-muted p-3">
          <img src="/media/images/nithinKamath.jpg" alt="Nitin Kamath" style={{ borderRadius: "100%", width: "60%", maxWidth: "220px" }}/>
          <h4 className="mt-5">Nitin Kamath</h4>
          <h6>Founder, CEO</h6>
        </div>
        <div className="col-12 col-md-6 p-3 mt-4 mt-md-2">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen</p>
          <p>
            Connect on <a href="">Homepage</a> / <a href="">TradingQnA</a> /{" "}
            <a href="">Twitter</a>
          </p>
        </div>
      </div>
    </div>
   );
}

export default Team;