import React from 'react';

function Hero() {
  return ( 
    <div className="container-fluid mt-2 pt-5 spacing">
      
      {/* Heading */}
      <div className="row text-center text-muted mb-3">
        <h2>Charges</h2>
        <p className="fs-5">List of all charges and taxes.</p>
      </div>

      {/* Cards */}
      <div className="row text-center text-muted p-5">
        
        <div className="col-12 col-md-4">
          <img 
            src="/media/images/pricingEquity.svg" 
            alt="Pricing Equity" 
            className="img-fluid mb-3"
            style={{ maxWidth: "60%" }}
          />
          <h3 className="mb-3">Free equity delivery</h3>
          <p>
            All equity delivery investments (NSE, BSE),
            are absolutely free — ₹0 brokerage.
          </p>
        </div>

        <div className="col-12 col-md-4">
          <img 
            src="/media/images/intradayTrades.svg" 
            alt="Intraday Trades" 
            className="img-fluid mb-3"
            style={{ maxWidth: "60%" }}
          />
          <h3 className="mb-3">Intraday and F&O trades</h3>
          <p>
            Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades across
            equity, currency, and commodity trades. Flat ₹20 on all option trades.
          </p>
        </div>

        <div className="col-12 col-md-4">
          <img 
            src="/media/images/pricing0.svg" 
            alt="Pricing 0" 
            className="img-fluid mb-3"
            style={{ maxWidth: "60%" }}
          />
          <h3 className="mb-3">Free direct MF</h3>
          <p>
            All direct mutual fund investments are absolutely free — ₹0 commissions & DP charges.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Hero;
