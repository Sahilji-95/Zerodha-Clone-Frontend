import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(245,245,245)" }}>
      <div className="container p-5 ">
        <div className="row">
          <div className="col">
            <img
              src="media/images/logo.svg"
              alt="Logo"
              style={{ width: "75%" }}
            />
            <p className="text-muted mt-4">
              © 2010 - 2026, Zerodha Broking Ltd. <br />
              All rights reserved.
            </p>
            <div>
              <Link
                to="https://x.com/JiSahil76301"
                style={{ textDecoration: "none" }}
              >
                <i class="fa-brands fa-x-twitter fs-4"></i>
              </Link>
              <Link to="" style={{ textDecoration: "none" }} className="mx-2">
                <i class="fa-brands fa-square-facebook fs-4"></i>
              </Link>
              <Link
                to="https://www.instagram.com/sahil.__.ji/"
                style={{ textDecoration: "none" }}
                className="mx-2"
              >
                <i class="fa-brands fa-instagram fs-4"></i>
              </Link>
              <Link
                to="https://www.linkedin.com/in/sahil-kumar-gautam-2538a6361/"
                style={{ textDecoration: "none" }}
                className="mx-2 "
              >
                <i class="fa-brands fa-linkedin fs-4 "></i>
              </Link>
              <Link
                to="https://web.telegram.org/k/"
                style={{ textDecoration: "none" }}
                className="mx-2 "
              >
                <i class="fa-brands fa-telegram fs-4"></i>
              </Link>
            </div>
          </div>
          <div className="col lh-lg" id="links">
            <h4>Company</h4>
            <p>
              <Link to="/about">About</Link>
              <br />
              <Link to="/products">Product</Link>
              <br />
              <Link to="/pricing">Pricing</Link>
              <br />
              <Link to="">Refferal programme</Link>
              <br />
              <Link to="">Careers</Link>
              <br />
              <Link to="">Zerodha.tech</Link>
              <br />
              <Link to="">Press media</Link>
              <br />
              <Link to="">Zerodha cares (CRC)</Link>
            </p>
          </div>
          <div className="col lh-lg" id="links">
            <h4>Support</h4>
            <p>
              <Link to="/support">Contact us</Link>
              <br />
              <Link to="/support">Support portal</Link>
              <br />
              <Link to="">Z-Connect blog</Link>
              <br />
              <Link to="">List of charges</Link>
              <br />
              <Link to="">Downloads & resources</Link>
              <br />
            </p>
          </div>
          <div className="col lh-lg" id="links">
            <h4>Account</h4>
            <p>
              <Link to="/signup">Open an account </Link>
              <br />
              <Link to="">Fund transfe</Link> <br />
              <Link to="">60 Day challenge</Link>
            </p>
          </div>
        </div>
        <div className="mt-5 lh-lg">
          <p className="text-muted" style={{ fontSize: "12px" }}>
            Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration
            no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha
            Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered
            Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony,
            Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru -
            560078, Karnataka, India. For any complaints pertaining to
            securities broking please write to complaints@zerodha.com, for DP
            related to dp@zerodha.com. Please ensure you carefully read the Risk
            Disclosure Document as prescribed by SEBI | ICF
          </p>
          <p className="text-muted" style={{ fontSize: "12px" }}>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>
          <p className="text-muted" style={{ fontSize: "12px" }}>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>
          <p className="text-muted" style={{ fontSize: "12px" }}>
            Attention investors: 1 Stock brokers can accept securities as
            margins from clients only by way of pledge in the depository system
            w.e.f September 01, 2020. 2 Update your e-mail and phone number with
            your stock broker / depository participant and receive OTP directly
            from depository on your e-mail and/or mobile number to create
            pledge. 3 Check your securities / MF / bonds in the consolidated
            account statement issued by NSDL/CDSL every month.
          </p>
          <p className="text-muted" style={{ fontSize: "12px" }}>
            Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
          <p className="text-muted" style={{ fontSize: "12px" }}>
            *Customers availing insurance advisory services offered by Ditto
            (Tacterial Consulting Private Limited | IRDAI Registered Corporate
            Agent (Composite) License No CA0738) will not have access to the
            exchange investor grievance redressal forum, SEBI SCORES/ODR, or
            arbitration mechanism for such products.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
