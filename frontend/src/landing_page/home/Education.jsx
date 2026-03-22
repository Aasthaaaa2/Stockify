
function Education() {
  return ( 
    <div className="container-fluid mt-5 spacing">
      <div className="row">
        <div className="col">
          <img src="/media/images/education.svg" alt="Education" style={{width:"70%"}}/>
        </div>
        <div className="col">
          <h2 className="fs-2 mb-4 text-muted">Free and open market education</h2>
          <p style={{fontSize:"16px", color:"black"}}>Varsity, the largest online stock market education book in the world covering everyting from the basics to advanced trading.</p>
          <a href="" style={{textDecoration:"none"}}>Versity <i class="fa-solid fa-arrow-right"></i></a>
          <p className="mt-5" style={{fontSize:"16px",color:"black"}}>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
          <a href="" style={{textDecoration:"none"}}>TradingQ&A <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
   );
}

export default Education;