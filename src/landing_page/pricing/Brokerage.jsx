function Brokerage() {
  return (
    <div className="container p-5">
      <h1 className="mb-4 text-muted">Equity</h1>
      <div
        className="table-responsive border border-1 rounded-0"
        style={{ borderColor: "#eaeaeb" }}
      >
        <table
          className="table mb-0 align-middle"
          style={{ fontSize: "0.9rem", color: "#444" }}
        >
          <thead>
            <tr>
              <th
                className="py-4 px-3 border-bottom border-1 text-secondary fw-medium"
                style={{ minWidth: "150px" }}
              ></th>
              <th
                className="py-4 px-3 border-bottom border-1 text-secondary fw-medium"
                style={{ minWidth: "180px" }}
              >
                Equity delivery
              </th>
              <th
                className="py-4 px-3 border-bottom border-1 text-secondary fw-medium"
                style={{ minWidth: "200px" }}
              >
                Equity intraday
              </th>
              <th
                className="py-4 px-3 border-bottom border-1 text-secondary fw-medium"
                style={{ minWidth: "200px" }}
              >
                F&O - Futures
              </th>
              <th
                className="py-4 px-3 border-bottom border-1 text-secondary fw-medium"
                style={{ minWidth: "250px" }}
              >
                F&O - Options
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="py-4 px-3 text-secondary fw-medium border-bottom-0">
                Brokerage
              </td>
              <td className="py-4 px-3 border-bottom-0">Zero Brokerage</td>
              <td className="py-4 px-3 border-bottom-0">
                0.03% or Rs. 20/executed order whichever is lower
              </td>
              <td className="py-4 px-3 border-bottom-0">
                0.03% or Rs. 20/executed order whichever is lower
              </td>
              <td className="py-4 px-3 border-bottom-0">
                Flat Rs. 20 per executed order
              </td>
            </tr>

            <tr>
              <td className="py-4 px-3 text-secondary fw-medium border-bottom-0">
                STT/CTT
              </td>
              <td className="py-4 px-3 border-bottom-0">0.1% on buy & sell</td>
              <td className="py-4 px-3 border-bottom-0">
                0.025% on the sell side
              </td>
              <td className="py-4 px-3 border-bottom-0">
                0.02% on the sell side
              </td>
              <td className="py-4 px-3 border-bottom-0">
                <ul className="mb-0 ps-3">
                  <li className="mb-2">
                    0.125% of the intrinsic value on options that are bought and
                    exercised
                  </li>
                  <li>0.1% on sell side (on premium)</li>
                </ul>
              </td>
            </tr>

            <tr>
              <td className="py-4 px-3 text-secondary fw-medium border-bottom-0">
                Transaction charges
              </td>
              <td className="py-4 px-3 border-bottom-0">
                NSE: 0.00297%
                <br />
                BSE: 0.00375%
              </td>
              <td className="py-4 px-3 border-bottom-0">
                NSE: 0.00297%
                <br />
                BSE: 0.00375%
              </td>
              <td className="py-4 px-3 border-bottom-0">
                NSE: 0.00173%
                <br />
                BSE: 0
              </td>
              <td className="py-4 px-3 border-bottom-0">
                NSE: 0.03503% (on premium)
                <br />
                BSE: 0.0325% (on premium)
              </td>
            </tr>

            <tr>
              <td className="py-4 px-3 text-secondary fw-medium border-bottom-0">
                GST
              </td>
              <td className="py-4 px-3 border-bottom-0">
                18% on (brokerage + SEBI charges + transaction charges)
              </td>
              <td className="py-4 px-3 border-bottom-0">
                18% on (brokerage + SEBI charges + transaction charges)
              </td>
              <td className="py-4 px-3 border-bottom-0">
                18% on (brokerage + SEBI charges + transaction charges)
              </td>
              <td className="py-4 px-3 border-bottom-0">
                18% on (brokerage + SEBI charges + transaction charges)
              </td>
            </tr>

            <tr>
              <td className="py-4 px-3 text-secondary fw-medium border-bottom-0">
                SEBI charges
              </td>
              <td className="py-4 px-3 border-bottom-0">₹10 / crore</td>
              <td className="py-4 px-3 border-bottom-0">₹10 / crore</td>
              <td className="py-4 px-3 border-bottom-0">₹10 / crore</td>
              <td className="py-4 px-3 border-bottom-0">₹10 / crore</td>
            </tr>

            <tr>
              <td className="py-4 px-3 text-secondary fw-medium border-bottom-0">
                Stamp charges
              </td>
              <td className="py-4 px-3 border-bottom-0">
                0.015% or ₹1500 / crore on buy side
              </td>
              <td className="py-4 px-3 border-bottom-0">
                0.003% or ₹300 / crore on buy side
              </td>
              <td className="py-4 px-3 border-bottom-0">
                0.002% or ₹200 / crore on buy side
              </td>
              <td className="py-4 px-3 border-bottom-0">
                0.003% or ₹300 / crore on buy side
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Brokerage;
