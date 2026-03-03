function Hero() {
  return (
    <div className="container p-5 mt-5 mb-5">
      <div className="row text-center">
        <h1 className="fw-light">Charges</h1>
        <h2 className="fw-lighter">List of all charges and taxes</h2>
      </div>
      <div className="row p-5 mt-5">
        <div className="col-4 text-center mt-5 mb-5">
          <img
            src="media/images/pricing0.svg"
            alt=""
            style={{ width: "70%" }}
          />
          <h1 className="fw-light mt-4">Free equity delivery</h1>
          <p className="text-muted mt-4 lh-lg">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col-4 text-center mt-5 mb-5">
          <img
            src="media/images/intradayTrades.svg"
            alt="hgfd"
            style={{ width: "70%" }}
          />
          <h1 className="fw-light mt-4">Free equity delivery</h1>
          <p className="text-muted mt-4 lh-lg">
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col-4 text-center mt-5 mb-5">
          <img
            src="media/images/pricing0.svg"
            alt="kjhg"
            style={{ width: "70%" }}
          />
          <h1 className="fw-light mt-4">Free equity delivery</h1>
          <p className="text-muted mt-4 lh-lg">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
