import { Link } from "react-router-dom";

function Team() {
  return (
    <>
      <div className="container p-5">
        <div className="row mt-5 mb-5">
          <h2 className="text-center">People</h2>
        </div>
        <div className="row">
          <div className="col  text-center">
            <img
              src="media/images/babu.jpeg"
              alt="asdfgh"
              style={{ borderRadius: "100%", width: "50%" }}
            />
            <p className="pt-4">Vikkee Ji</p>
            <p className="text-muted">Founder, CEO</p>
          </div>
          <div className="col pt-4 lh-lg">
            <p className="text-muted">
              Vikkee bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </p>
            <p className="text-muted">
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>
            <p className="text-muted">Playing cricket is his zen.</p>
            <p className="text-muted">
              Connect on{" "}
              <Link to="" style={{ textDecoration: "none" }}>
                Instagram
              </Link>{" "}
              /{" "}
              <Link to="" style={{ textDecoration: "none" }}>
                Linkdin
              </Link>
              /{" "}
              <Link to="" style={{ textDecoration: "none" }}>
                Telegram
              </Link>
            </p>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col  text-center">
            <img
              src="/media/images/parveen.jpeg"
              alt="Nithin"
              style={{ borderRadius: "100%", width: "50%" }}
            />
            <p className="pt-4">Praveen Kumar</p>
            <p className="text-muted">Co-Founder & CFO</p>
            <div class="dropdown">
              <button
                class="btn dropdown-toggle"
                type="button"
                id="dropdownMenu2"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Bio
              </button>
              <ul class="dropdown-menu" aria-labelledby="dropdownMenu2">
                <li>
                  <p class="dropdown-item mb-0">
                    Praveen is an astute and experienced investor, <br />
                    and he heads financial planning at Zerodha. <br />
                    An avid reader, he always <br />
                    appreciates a good game of chess.
                  </p>
                </li>
              </ul>
            </div>
          </div>
          <div className="col  text-center">
            <img
              src="/media/images/shiva.jpeg"
              alt="Nithin"
              style={{ borderRadius: "100%", width: "50%" }}
            />
            <p className="pt-4">Shiva Kumar</p>
            <p className="text-muted">CTO</p>
            <div class="dropdown">
              <button
                class="btn  dropdown-toggle"
                type="button"
                id="dropdownMenu2"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Bio
              </button>
              <ul class="dropdown-menu" aria-labelledby="dropdownMenu2">
                <li>
                  <p class="dropdown-item mb-0">
                    Shiva has a PhD in Artificial <br />
                    Intelligence & Computational Linguistics, and is the <br />
                    brain behind all our technology and products. He has been a{" "}
                    <br /> developer from his adolescence and <br />
                    continues to write code every day.
                  </p>
                </li>
              </ul>
            </div>
          </div>
          <div className="col  text-center">
            <img
              src="/media/images/sahil.jpeg"
              alt="Nithin"
              style={{ borderRadius: "100%", width: "50%" }}
            />
            <p className="pt-4">Sahil Ji</p>
            <p className="text-muted">COO</p>
            <div class="dropdown">
              <button
                class="btn  dropdown-toggle"
                type="button"
                id="dropdownMenu2"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Bio
              </button>
              <ul class="dropdown-menu" aria-labelledby="dropdownMenu2">
                <li>
                  <p class="dropdown-item mb-0">
                    Sahil is the backbone of Zerodha taking <br />
                    care of operations and ensuring that we are <br /> compliant
                    to rules and regulations. He has over a dozen certifications{" "}
                    <br />
                    in financial markets and is also proficient in technical
                    analysis. <br />
                    Workouts, cycling, and adventuring <br />
                    is what he does outside of Zerodha.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Team;
