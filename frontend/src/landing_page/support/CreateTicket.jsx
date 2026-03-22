function CreateTicket() {
  return (
    <div className="container-fluid spacing">
      <div className="row justify-content-start ms-3">
        <div className="col-12 col-lg-8 mt-lg-3">
          <div className="accordion" id="accordionExample">
            <div className="accordion-item ">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed fw-semibold fs-6 fs-md-5"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="false"
                  aria-controls="collapseOne"
                >
                  <span className="me-2 me-md-3 fs-5 fs-md-4">
                    <i
                      class="fa-solid fa-circle-plus"
                      style={{ color: "#387ED1" }}
                    ></i>
                  </span>
                  Account Opening
                </button>
              </h2>
              <div
                id="collapseOne"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <ul style={{ color: "#387ED1", lineHeight: "2.5" }}>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Resident Individual
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Minor
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Non Resident Indian (NRI)
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Company, Partnership, HUF and LLP
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Glossary
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="accordion-item mt-4 border-top">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed fw-semibold fs-6 fs-md-5"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  <span className="me-2 me-md-3 fs-5 fs-md-4">
                    <i
                      className="fa-regular fa-circle-user"
                      style={{ color: "#387ED1" }}
                    ></i>
                  </span>
                  Your Zerodha Account
                </button>
              </h2>
              <div
                id="collapseTwo"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <ul style={{ color: "#387ED1", lineHeight: "2.5" }}>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Your Profile
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Account modification
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Client Master Report (CMR) and Depository Participant
                        (DP)
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Nomination
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Transfer and conversion of securities
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="accordion-item mt-4 border-top">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed fw-semibold fs-6 fs-md-5"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  <span className="me-2 me-md-3 fs-5 fs-md-4">
                    <i
                      class="fa-solid fa-chart-area"
                      style={{ color: "#387ED1" }}
                    ></i>
                  </span>
                  Kite
                </button>
              </h2>
              <div
                id="collapseThree"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <ul style={{ color: "#387ED1", lineHeight: "2.5" }}>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        IPO
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Trading FAQs
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Margin Trading Facility (MTF) and Margins
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Charts and orders
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Alerts and Nudges
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        General
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="accordion-item mt-4 border-top">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed fw-semibold fs-6 fs-md-5"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFour"
                  aria-expanded="false"
                  aria-controls="collapseFour"
                >
                  <span className="me-2 me-md-3 fs-5 fs-md-4">
                    <i
                      class="fa-solid fa-indian-rupee-sign"
                      style={{ color: "#387ED1" }}
                    ></i>
                  </span>
                  Funds
                </button>
              </h2>
              <div
                id="collapseFour"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <ul style={{ color: "#387ED1", lineHeight: "2.5" }}>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Add money
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Withdraw money
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Add bank accounts
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        eMandates
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="accordion-item mt-4 border-top">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed fw-semibold fs-6 fs-md-5"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFive"
                  aria-expanded="false"
                  aria-controls="collapseFive"
                >
                  <span className="me-2 me-md-3 fs-5 fs-md-4">
                    <i
                      class="fa-solid fa-id-badge"
                      style={{ color: "#387ED1" }}
                    ></i>
                  </span>
                  Console
                </button>
              </h2>
              <div
                id="collapseFive"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <ul style={{ color: "#387ED1", lineHeight: "2.5" }}>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Portfolio
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Corporate actions
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Funds statement
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Reports
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Profile
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Segment
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="accordion-item mt-4 border-top">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed fw-semibold fs-6 fs-md-5"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseSix"
                  aria-expanded="false"
                  aria-controls="collapseSix"
                >
                  <span className="me-2 me-md-3 fs-5 fs-md-4">
                    <i
                      class="fa-solid fa-coins"
                      style={{ color: "#387ED1" }}
                    ></i>
                  </span>
                  Coin
                </button>
              </h2>
              <div
                id="collapseSix"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <ul style={{ color: "#387ED1", lineHeight: "2.5" }}>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Mutual funds
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        National Pension Scheme (NPS)
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Features on Coin
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        Payment and Orders
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        style={{ textDecoration: "none", color: "#387ED1" }}
                      >
                        General
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-4 mt-3 mt-lg-1">
          <div className="p-3 p-md-4 bg-warning bg-opacity-10 border-start border-5 border-warning">
            <ul style={{ lineHeight: "2.0" }}>
              <li>
                <a
                  href="#"
                  className="fw-normal"
                  style={{ fontSize: "17px", color: "#397dd0" }}
                >
                  Offer for sale (OFS) – January 2026
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="fw-normal"
                  style={{ fontSize: "17px", color: "#397dd0" }}
                >
                  Current Takeovers and Delisting – January 2026
                </a>
              </li>
            </ul>
          </div>
          <div className="card mt-4">
            <div className="card-header fs-6 fs-md-5">Quick links</div>

            <ul className="list-group list-group-flush p-1" style={{fontSize:"17px"}}>
              <li className="list-group-item">
                <a href="#" className="text-decoration-none" style={{color: "#397dd0"}}>
                  1. Track account opening
                </a>
              </li>
              <li className="list-group-item">
                <a href="#" className="text-decoration-none" style={{color: "#397dd0"}}>
                  2. Track segment activation
                </a>
              </li>
              <li className="list-group-item">
                <a href="#" className="text-decoration-none" style={{color: "#397dd0"}}>
                  3. Intraday margins
                </a>
              </li>
              <li className="list-group-item">
                <a href="#" className="text-decoration-none" style={{color: "#397dd0"}}>
                  4. Kite user manual
                </a>
              </li>
              <li className="list-group-item">
                <a href="#" className="text-decoration-none" style={{color: "#397dd0"}}>
                  5. Learn how to create a ticket
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
