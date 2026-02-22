function Pricing() {
  return (
    <div className="container  p-5">
      <h5 className="text-muted mb-4">Charges for account opening</h5>
      <div
        className="border border-1 rounded-0"
        style={{ borderColor: "#e0e0e0" }}
      >
        <table className="table mb-0">
          <thead>
            <tr>
              <th
                className="py-3 px-4 fw-semibold text-secondary border-bottom"
                style={{ width: "80%" }}
              >
                Type of account
              </th>
              <th className="py-3 px-4 fw-semibold text-secondary border-bottom">
                Charges
              </th>
            </tr>
          </thead>

          <tbody className="text-dark" style={{ fontSize: "0.95rem" }}>
            <tr>
              <td className="py-4 px-4 align-middle border-bottom">
                Online account
              </td>
              <td className="py-4 px-4 align-middle border-bottom">
                <span
                  className="badge rounded-1"
                  style={{
                    backgroundColor: "#69A765",
                    padding: "0.45em 0.8em",
                    fontWeight: "500",
                  }}
                >
                  FREE
                </span>
              </td>
            </tr>

            <tr>
              <td className="py-4 px-4 align-middle border-bottom">
                Offline account
              </td>
              <td className="py-4 px-4 align-middle border-bottom">
                <span
                  className="badge rounded-1"
                  style={{
                    backgroundColor: "#69A765",
                    padding: "0.45em 0.8em",
                    fontWeight: "500",
                  }}
                >
                  FREE
                </span>
              </td>
            </tr>

            <tr>
              <td className="py-4 px-4 align-middle border-bottom">
                NRI account (offline only)
              </td>
              <td className="py-4 px-4 align-middle border-bottom">₹ 500</td>
            </tr>

            <tr className="table-light">
              <td className="py-4 px-4 align-middle border-bottom-0 text-secondary">
                Partnership, LLP, HUF, or Corporate accounts (offline only)
              </td>
              <td className="py-4 px-4 align-middle border-bottom-0 text-secondary">
                ₹ 500
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="text-muted mt-5 lh-lg">
        <h6 c>Disclaimer</h6>
        <p style={{ fontSize: "13px" }}>
          For Delivery based trades, a minimum of ₹0.01 will be charged per
          contract note. Clients who opt to receive physical contract notes will
          be charged ₹20 per contract note plus courier charges. Brokerage will
          not exceed the rates specified by SEBI and the exchanges. All
          statutory and regulatory charges will be levied at actuals. Brokerage
          is also charged on expired, exercised, and assigned options contracts.
          Free investments are available only for our retail individual clients.
          Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20
          (whichever is less) as delivery brokerage. A brokerage of 0.25% of the
          contract value will be charged for contracts where physical delivery
          happens. For netted off positions in physically settled contracts, a
          brokerage of 0.1% will be charged.
        </p>
      </div>
    </div>
  );
}

export default Pricing;
