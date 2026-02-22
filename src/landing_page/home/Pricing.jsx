function Pricing() {
  return (
    <>
      <div className="container mt-5 p-5">
        <div className="row">
          <div className="col-6">
            <h1 className="fw-light">Unbeatable pricing</h1>
            <p className="text-muted mt-3">
              We pioneered the concept of discount broking and price
              transparency in India. Flat fees and no hidden charges.
            </p>
            <a href="/" style={{ textDecoration: "none" }}>
              See pricing <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          <div className="col-6 d-flex justify-content-center">
            <div className="row">
              <div className="col">
                <img src="/media/images/pricing0.svg" alt="Pricing Image" />
                <p className="text-muted">Free account opening</p>
              </div>
              <div className="col">
                <img src="/media/images/pricing0.svg" alt="Pricing Image" />
                <p className="text-muted">
                  Free equity delivery and direct mutual funds
                </p>
              </div>
              <div className="col">
                <img
                  src="/media/images/intradayTrades.svg"
                  alt="Pricing Image"
                />
                <p className="text-muted">Intraday and F&O</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Pricing;
