import { Link } from "react-router-dom";

function CreateTicket() {
  return (
    <div className="container p-5 mt-5">
      <div className="row">
        <div className="col lh-lg" id="links">
          <h4>Account Opening</h4>
          <p>
            <Link to="/signup">Online Account Opening</Link>
            <br />
            <Link to="">Offline Account Opening</Link>
            <br />
            <Link to="">Company, Partnership and HUF Account Opening</Link>
            <br />
            <Link to="">NRI Account Opening</Link>
            <br />
            <Link to="">Charges at Zerodha</Link>
            <br />
            <Link to="">Zerodha IDFC FIRST Bank 3-in-1 Account</Link>
            <br />
            <Link to="">Getting Started</Link>
          </p>
        </div>
        <div className="col lh-lg" id="links">
          <h4>Your Zerodha Account (Center Column)</h4>
          <p>
            <Link to="">Login Credentials</Link>
            <br />
            <Link to="">Account Modification and Segment Addition</Link>
            <br />
            <Link to="">DP ID and bank details</Link>
            <br />
            <Link to="">Your Profile</Link>
            <br />
            <Link to="">Transfer and conversion of shares</Link>
          </p>
        </div>
        <div className="col lh-lg" id="links">
          <h4>Your Zerodha Account (Right Column)</h4>
          <p>
            <Link to="">Margin/leverage, Product and Order types</Link>
            <br />
            <Link to="">Kite Web and Mobile</Link>
            <br />
            <Link to="">Trading FAQs</Link>
            <br />
            <Link to="">Corporate Actions</Link>
            <br />
            <Link to="">Sentinel</Link>
            <br />
            <Link to="">Kite API</Link>
            <br />
            <Link to="">Pi and other platforms</Link>
            <br />
            <Link to="">Stockreports+</Link>
          </p>
        </div>
      </div>
      <div className="row">
        <div className="col lh-lg" id="links">
          <h4>Funds</h4>
          <p>
            <Link to="">Adding Funds</Link>
            <br />
            <Link to="">Fund Withdrawal</Link>
            <br />
            <Link to="">eMandates</Link>
            <br />
            <Link to="">Adding Bank Accounts</Link>
          </p>
        </div>
        <div className="col lh-lg" id="links">
          <h4>Console</h4>
          <p>
            <Link to="">Reports</Link>
            <br />
            <Link to="">Ledger</Link>
            <br />
            <Link to="">Portfolio</Link>
            <br />
            <Link to="">60 Day Challenge</Link>
            <br />
          </p>
        </div>
        <div className="col lh-lg" id="links">
          <h4>Coin</h4>
          <p>
            <Link to="">Understanding Mutual Funds</Link>
            <br />
            <Link to="">About Coin</Link>
            <br />
            <Link to="">Buying and Selling through Coin</Link>
            <br />
            <Link to="">Starting an SIP</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
