
function Stats() {
  return ( 
    <div className="container-fluid spacing mt-5">
      <div className="row">
        <div className="col-6 p-3">
          <h2 className="fs-2 mb-5 text-muted">Trust with confidence</h2>
          <h3 className="fs-4 text-muted">Customer-first always</h3>
          <p className="text-muted">That's why 1.3+ crore customers trust Zerodha with &#8377;3.5+ lakh crores worth of equity investments.</p>
          <h3 className="fs-4 text-muted">No spam or gimmicks</h3>
          <p className="text-muted">No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
          <h3 className="fs-4 text-muted">The Zerodha Universe</h3>
          <p className="text-muted">Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
          <h3 className="fs-4 text-muted">Do better with money</h3>
          <p className="text-muted">With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
        </div>
        <div className="col-6 text-center p-5 mb-5">
          <img src="/media/images/ecosystem.png" style={{width:"90%"}}/>
          <div>
            <a href="" className="mx-5" style={{textDecoration:"none"}}>Explore our products <i class="fa-solid fa-arrow-right"></i></a>
            <a href="" style={{textDecoration:"none"}}>Try kite demo <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>
      </div>
    </div>
   );
}

export default Stats;