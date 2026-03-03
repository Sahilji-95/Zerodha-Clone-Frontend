import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="container-fluid " id="supportHero">
      <div className="p-5" id="supportWrappers">
        <h4>Support Portal</h4>
        <Link to="">Track ticket</Link>
      </div>
      <div className="row mb-5" id="supportWrappers">
        <div className="col-5">
          <h3 className="fs-3">
            Search for an answer or browse help topic to create a ticket
          </h3>
          <input
            type="text"
            placeholder="Eg:how do i activate F&O why is my order getting rejected..."
            className="inputBox"
          />{" "}
          <br />
          <Link to="">Track Account</Link>
          <Link to="">Opening track segment</Link>
          <Link to="">Activation inatrady</Link>
          <Link to="">Margin kite</Link>
          <Link to="">User manual</Link>
        </div>
        <div className="col-2"></div>
        <div className="col-5">
          <h3 className="fs-3">Featured </h3>
          <ol>
            <li>
              <Link to="">Current Takeovers and Delisting - January 2024</Link>
            </li>
            <li>
              <Link to="">Latest Intraday leverage - MSI & CO</Link>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
