import React from "react";

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <div className="col-8">
          {/* Accordion Wrapper */}
          <div className="accordion" id="ticketAccordion">
            {/* Card-1 */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button
                  className="accordion-button collapsed d-flex align-items-center"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="false"
                  aria-controls="collapseOne"
                >
                  <i
                    className="fa-solid fa-circle-plus me-2"
                    style={{ color: "#0d6efd" }}
                  ></i>
                  <span style={{ fontSize: "1.1rem", fontWeight: "500" }}>
                    Account Opening
                  </span>
                </button>
              </h2>

              <div
                id="collapseOne"
                className="accordion-collapse collapse"
                aria-labelledby="headingOne"
                data-bs-parent="#ticketAccordion"
              >
                <div className="accordion-body">
                  <ul>
                    <li><a style={{ textDecoration: "none" }} href="#">Resident individual</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Minor</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Non Resident Indian (NRI)</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Company, Partnership, HUF and LLP</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Glossary</a></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card-2 */}
            <div className="accordion-item mt-3">
              <h2 className="accordion-header" id="headingTwo">
                <button
                  className="accordion-button collapsed d-flex align-items-center border"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  <i
                    className="fa-solid fa-circle-user me-2"
                    style={{ color: "#0d6efd" }}
                  ></i>
                  <span style={{ fontSize: "1.1rem", fontWeight: "500" }}>
                    Your Zerodha Account
                  </span>
                </button>
              </h2>

              <div
                id="collapseTwo"
                className="accordion-collapse collapse"
                aria-labelledby="headingTwo"
                data-bs-parent="#ticketAccordion"
              >
                <div className="accordion-body">
                  <ul>
                    <li><a style={{ textDecoration: "none" }} href="#">Your Profile</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Account modification</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Client Master Report (CMR) and Depository Participation (DP)</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Nominaton</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Transfer and conversion of securities</a></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Card-3 */}
            <div className="accordion-item mt-3">
              <h2 className="accordion-header" id="headingThree">
                <button
                  className="accordion-button collapsed d-flex align-items-center border"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  <i
                    className="fa-solid fa-satellite me-2"
                    style={{ color: "#0d6efd" }}
                  ></i>
                  <span style={{ fontSize: "1.1rem", fontWeight: "500" }}>
                    Kite
                  </span>
                </button>
              </h2>

              <div
                id="collapseThree"
                className="accordion-collapse collapse"
                aria-labelledby="headingThree"
                data-bs-parent="#ticketAccordion"
              >
                <div className="accordion-body">
                  <ul>
                    <li><a style={{ textDecoration: "none" }} href="#">IPO</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Trading FAQs</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Margin Trading Facility (MTF) and Margins</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Charts and Orders</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Alert and Nudges</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Genral</a></li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Card-4 */}
            <div className="accordion-item mt-3">
              <h2 className="accordion-header" id="headingFour">
                <button
                  className="accordion-button collapsed d-flex align-items-center border"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFour"
                  aria-expanded="false"
                  aria-controls="collapseFour"
                >
                  <i
                    className="fa-solid fa-filter-circle-dollar me-2"
                    style={{ color: "#0d6efd" }}
                  ></i>
                  <span style={{ fontSize: "1.1rem", fontWeight: "500" }}>
                    Funds
                  </span>
                </button>
              </h2>

              <div
                id="collapseFour"
                className="accordion-collapse collapse"
                aria-labelledby="headingFour"
                data-bs-parent="#ticketAccordion"
              >
                <div className="accordion-body">
                  <ul>
                    <li><a style={{ textDecoration: "none" }} href="#">Add money</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Withdraw money</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Add bank accounts</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">eMandates</a></li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Card-5 */}
            <div className="accordion-item mt-3">
              <h2 className="accordion-header" id="headingFive">
                <button
                  className="accordion-button collapsed d-flex align-items-center border"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFive"
                  aria-expanded="false"
                  aria-controls="collapseFive"
                >
                  <i
                    className="fa-solid fa-circle-notch me-2"
                    style={{ color: "#0d6efd" }}
                  ></i>
                  <span style={{ fontSize: "1.1rem", fontWeight: "500" }}>
                    Console
                  </span>
                </button>
              </h2>

              <div
                id="collapseFive"
                className="accordion-collapse collapse"
                aria-labelledby="headingFive"
                data-bs-parent="#ticketAccordion"
              >
                <div className="accordion-body">
                  <ul>
                    <li><a style={{ textDecoration: "none" }} href="#">Portfolio</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Corporate actions</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Funds statement</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Reports</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Profile</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Segments</a></li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Card-6 */}
            <div className="accordion-item mt-3">
              <h2 className="accordion-header" id="headingSix">
                <button
                  className="accordion-button collapsed d-flex align-items-center border"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseSix"
                  aria-expanded="false"
                  aria-controls="collapseSix"
                >
                  <i
                    className="fa-solid fa-coins me-2"
                    style={{ color: "#0d6efd" }}
                  ></i>
                  <span style={{ fontSize: "1.1rem", fontWeight: "500" }}>
                    Coin
                  </span>
                </button>
              </h2>

              <div
                id="collapseSix"
                className="accordion-collapse collapse"
                aria-labelledby="headingSix"
                data-bs-parent="#ticketAccordion"
              >
                <div className="accordion-body">
                  <ul>
                    <li><a style={{ textDecoration: "none" }} href="#">Mutual Funds</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">National Pension Scheme (NPS)</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Fixed Deposit (FD)</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Features on Coin</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Payments and Orders</a></li>
                    <li><a style={{ textDecoration: "none" }} href="#">Genral</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-4">
            <div style={{backgroundColor:"#FFF8DC"}} className="p-3">
                <ul>
                    <a href="" style={{textDecoration:"none"}}><li>Exclusion of F&O contracts on 8 securities from August 29, 2025</li></a>
                    <a href="" style={{textDecoration:"none"}}><li>Revision in expiry day of Index and Stock derivatives contracts</li></a>
                </ul>
            </div>
            <div className="mt-5 " style={{width:"100%",height:"3rem"}}>
                <div className="border fs-5 p-2" style={{backgroundColor:"#eeeee4"}}>Quick links</div>
                <div className="border mt-3 mb-3 p-2">
                    <a href="" style={{textDecoration:"none"}}>1. Track account opening</a>
                </div>
                <div className="border mt-3 mb-3 p-2">
                    <a href="" style={{textDecoration:"none"}}>2. Track segment activation</a>
                </div>
                <div className="border mt-3 mb-3 p-2">
                    <a href="" style={{textDecoration:"none"}}>3. Intraday margins</a>
                </div>
                <div className="border mt-3 mb-3 p-2">
                    <a href="" style={{textDecoration:"none"}}>4. Kite user manual</a>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
