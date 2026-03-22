
function Awards() {
  return ( 
    <div className="container-fluid mt-5 spacing">
      <div className="row">
        <div className="col-4">
          <img src="/media/images/largestBroker.svg" alt="Awards"/>
        </div>
        <div className="col-2"></div>
        <div className="col-6 p-5 mt-3">
          <h2 className="fs-2 text-muted">Largest stock broker in India</h2>
          <p className="mb-5">2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
          <div className="row mb-5">
            <div className="col-6">
              <ul>
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>  
            </div>
            <div className="col-6">
              <ul>
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and Govt. Securities</li>
              </ul>
            </div>
          </div>
          <img src="/media/images/pressLogos.png" alt="Press Logos" style={{width:"90%"}}/>
        </div>
      </div>
    </div>
   );
}

export default Awards;