let styles={
  li:{
    fontSize:"13px"
  }
}

function Brokarage() {
  return ( 
    <div className="container-fluid spacing px-md-5 mt-4">
      <div className="row px-3 px-md-5">
        <h2 className="text-muted fs-4">Charges for account opening</h2>
        <div className="table-responsive">
          <table className="table table-light table-striped mt-4">
            <thead>
              <tr style={{fontWeight:"500"}}>
                <td>Type of account</td>
                <td>Charges</td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Online account</td>
                <td><span style={{backgroundColor:"#44cc00",color:"white",padding:"2px 10PX", borderRadius:"5px"}}>FREE</span></td>
              </tr>
              <tr>
                <td>Offline account</td>
                <td><span style={{backgroundColor:"#44cc00",color:"white",padding:"2px 10PX", borderRadius:"5px"}}>FREE</span></td>
              </tr>
              <tr>
                <td>NRI account (offline only)</td>
                <td>₹ 500</td>
              </tr>
              <tr>
                <td>Partnership, LLP, HUF, or Corporate accounts (offline only)</td>
                <td>₹ 500</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="row px-3 px-md-5 mt-5">
        <h2 className="text-muted fs-4">Demat AMC (Annual Maintenance Charge)</h2>
        <div className="table-responsive">
          <table className="table table-light table-striped mt-4">
            <thead>
              <tr style={{fontWeight:"500"}}>
                <td>Value of holdings</td>
                <td>AMC</td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Up to ₹4 lakh</td>
                <td><span style={{backgroundColor:"#44cc00",color:"white",padding:"2px 10PX", borderRadius:"5px"}}>FREE*</span></td>
              </tr>
              <tr>
                <td>₹4 lakh - ₹10 lakh</td>
                <td>₹ 100 per year, charged quarterly*</td>
              </tr>
              <tr>
                <td>Above ₹10 lakh</td>
                <td>₹ 300 per year, charged quarterly</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{fontSize:"14px"}}>* Lower AMC is applicable only if the account qualifies as a Basic Services Demat Account (BSDA). BSDA account holders cannot hold more than one demat account. To learn more about BSDA,<br/><a href="" style={{textDecoration:"none"}}>click here.</a></p>
      </div>

      <div className="row px-3 px-md-5 mt-5">
        <h2 className="text-muted fs-4">Charges for optional value added services</h2>
        <div className="table-responsive">
          <table className="table table-light table-striped mt-4">
            <thead>
              <tr style={{fontWeight:"500"}}>
                <td>Service</td>
                <td>Billing frequency</td>
                <td>Charges</td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Tickertape</td>
                <td>Monthly / Annual</td>
                <td>	Free: 0 | Pro: 249/2399</td>
              </tr>
              <tr>
                <td>Smallcase</td>
                <td>Per transaction</td>
                <td>Buy & Invest More: 100 | SIP: 10</td>
              </tr>
              <tr>
                <td>Kite Connect</td>
                <td>Monthly</td>
                <td>Connect: 500 | Personal: Free</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="row px-3 px-md-5 mt-4">
        <h2 className="text-muted fs-4">Charges explained</h2>
        <div className="col-12 col-md-6 mt-5">
          <h6 className="mb-3 text-muted">Securities/Commodities transaction tax</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>Tax by the government when transacting on the exchanges. Charged as above on both buy and sell sides when trading equity delivery. Charged only on selling side when trading intraday or on F&O.</p>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>When trading at Zerodha, STT/CTT can be a lot more than the brokerage we charge. Important to keep a tab.</p>
          <h6 className="mb-3 text-muted mt-3">Transaction/Turnover Charges</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>Charged by exchanges (NSE, BSE, MCX) on the value of your transactions.</p>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been merged into a new group X w.e.f 01.12.2017)</p>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>BSE has revised transaction charges in SS and ST groups to ₹1,00,000 per crore of gross turnover.</p>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>BSE has revised transaction charges for group A, B and other non exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat rate basis w.e.f. December 1, 2022.</p>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>BSE has revised transaction charges in M, MT, TS and MS groups to ₹275 per crore of gross turnover.</p>
          <h6 className="mb-3 text-muted mt-3">Call & trade</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>Additional charges of ₹50 per order for orders placed through a dealer at Zerodha including auto square off orders.</p>
          <h6 className="mb-3 text-muted mt-3">Stamp charges</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>Stamp charges by the Government of India as per the Indian Stamp Act of 1899 for transacting in instruments on the stock exchanges and depositories.</p>
          <h6 className="mb-3 text-muted mt-3">NRI brokerage charges</h6>
          <ul className="text-muted" >
            <li style={styles.li}>For a non-PIS account, 0.5% or ₹50 per executed order for equity and F&O (whichever is lower).</li>
            <li style={styles.li}>For a PIS account, 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
            <li style={styles.li}>₹500 + GST as yearly account maintenance charges (AMC) charges.</li>
          </ul>
          <h6 className="mb-3 text-muted mt-3">Account with debit balance</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</p>
          <h6 className="mb-3 text-muted mt-3">Charges for Investor's Protection Fund Trust (IPFT) by NSE</h6>
          <ul className="text-muted" >
            <li style={styles.li}>Equity and Futures - ₹10 per crore + GST of the traded value.</li>
            <li style={styles.li}>Options - ₹50 per crore + GST traded value (premium value).</li>
            <li style={styles.li}>Currency - ₹0.05 per lakh + GST of turnover for Futures and ₹2 per lakh + GST of premium for Options.</li>
          </ul>
          <h6 className="mb-3 text-muted mt-3">Margin Trading Facility (MTF)</h6>
          <ul className="text-muted" >
            <li style={styles.li}>MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount. The interest is applied from T+1 day until the day MTF stocks are sold.</li>
            <li style={styles.li}>MTF Brokerage: 0.3% or Rs. 20/executed order, whichever is lower.</li>
            <li style={styles.li}>MTF pledge charge: ₹15 + GST per pledge and unpledge request per ISIN.</li>
          </ul>
        </div>
        <div className="col-12 col-md-6 mt-5">
          <h6 className="mb-3 text-muted">GST</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>Tax levied by the government on the services rendered. 18% of ( brokerage + SEBI charges + transaction charges)</p>
          <h6 className="mb-3 text-muted">SEBI Charges</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.</p>
          <h6 className="mb-3 text-muted">DP (Depository participant) charges</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity.</p>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>Female demat account holders (as first holder) will enjoy a discount of ₹0.25 per transaction on the CDSL fee.</p>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>Debit transactions of mutual funds & bonds get an additional discount of ₹0.25 on the CDSL fee.</p>
          <h6 className="mb-3 text-muted">Pledging charges</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>₹30 + GST per pledge request per ISIN.</p>
          <h6 className="mb-3 text-muted">AMC (Account maintenance charges)</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>For BSDA demat account: Zero charges if the holding value is less than ₹4,00,000. To learn more about BSDA, <a href="" style={{textDecoration:"none"}}>Click here</a></p>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly (90 days). To learn more about AMC, <a href="" style={{textDecoration:"none"}}>Click here</a></p>
          <h6 className="mb-3 text-muted">Corporate action order charges</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>₹20 plus GST will be charged for OFS / buyback / takeover / delisting orders placed through Console.</p>
          <h6 className="mb-3 text-muted">Off-market transfer charges</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>₹25 per transaction.</p>
          <h6 className="mb-3 text-muted">Physical CMR request</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for subsequent requests.</p>
          <h6 className="mb-3 text-muted">Payment gateway charges</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>₹9 + GST (Not levied on transfers done via UPI)</p>
          <h6 className="mb-3 text-muted">Delayed Payment Charges</h6>
          <p className="text-muted mb-2" style={{fontSize:"13px"}}>Interest is levied at 18% a year or 0.05% per day on the debit balance in your trading account. <a href="" style={{textDecoration:"none"}}>Learn more.</a></p>
          <h6 className="mb-3 text-muted mt-3">Trading using 3-in-1 account with block functionality</h6>
          <ul className="text-muted" >
            <li style={styles.li}>Delivery & MTF Brokerage: 0.5% per executed order.</li>
            <li style={styles.li}>Intraday Brokerage: 0.05% per executed order.</li>
          </ul>
        </div>
        <h6 className="mb-3 text-muted mt-3">Disclaimer</h6>
        <p className="text-muted mb-2" style={{fontSize:"13px"}}>For Delivery based trades, a minimum of ₹0.01 will be charged per contract note. Clients who opt to receive physical contract notes will be charged ₹20 per contract note plus courier charges. Brokerage will not exceed the rates specified by SEBI and the exchanges. All statutory and regulatory charges will be levied at actuals. Brokerage is also charged on expired, exercised, and assigned options contracts. Free investments are available only for our retail individual clients. Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20 (whichever is less) as delivery brokerage. A brokerage of 0.25% of the contract value will be charged for contracts where physical delivery happens. For netted off positions in physically settled contracts, a brokerage of 0.1% will be charged.</p>
      </div>
    </div>
   );
}

export default Brokarage;