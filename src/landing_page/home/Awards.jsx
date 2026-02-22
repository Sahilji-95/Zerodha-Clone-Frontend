function Awards() {
  return (
    <div className="container mt-5 p-5">
      <div className="row">
        <div className="col-6">
          <img src="media/images/largestBroker.svg" alt="Broker image" />
        </div>
        <div className="col-6 mb-5">
          <h1 className="fw-light">Largest stock Broker in india</h1>
          <p className="mt-3 text-muted">
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes im india daily by trading and investing in:
          </p>
          <div className="row mt-5 mb-5">
            <div className="col-6">
              <ul className="text-muted">
                <p>
                  <li>Futures and Options</li>
                </p>
                <p>
                  <li>Commodity derivatives</li>
                </p>
                <p>
                  <li>Currency derivatives</li>
                </p>
              </ul>
            </div>
            <div className="col-6">
              <ul className="text-muted">
                <p>
                  <li>Stocks & IPOs</li>
                </p>
                <p>
                  <li>Direct mutual funds</li>
                </p>
                <p>
                  <li>Bond and Gove. Securities</li>
                </p>
              </ul>
            </div>
            <img
              src="media/images/pressLogos.png"
              alt="Press Logos"
              className="mt-5"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;
