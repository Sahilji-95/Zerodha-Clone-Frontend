function Hero() {
  return (
    <section className="container-fluid " id="supportHero">
      <div className="p-5" id="supportWrappers">
        <h4>Support Portal</h4>
        <a href="">Track ticket</a>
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
          <a href="">Track Account</a>
          <a href="">Opening track segment</a>
          <a href="">Activation inatrady</a>
          <a href="">Margin kite</a>
          <a href="">User manual</a>
        </div>
        <div className="col-2"></div>
        <div className="col-5">
          <h3 className="fs-3">Featured </h3>
          <ol>
            <li>
              <a href="">Current Takeovers and Delisting - January 2024</a>
            </li>
            <li>
              <a href="">Latest Intraday leverage - MSI & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
