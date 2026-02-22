function LeftSection({
  imageURL,
  productName,
  productDisc,
  tryDemo,
  learnMore,
}) {
  return (
    <>
      <div className="container p-5 mt-5">
        <div className="row">
          <div className="col-6 text-center">
            <img src={imageURL} />
          </div>
          <div className="col-1"></div>
          <div className="col-5 p-5">
            <h1>{productName}</h1>
            <p className="text-muted lh-lg mt-5">{productDisc}</p>
            <div className="mb-3">
              <a href={tryDemo} style={{ textDecoration: "none" }}>
                Try Demo <i class="fa-solid fa-arrow-right"></i>
              </a>
              <a
                href={learnMore}
                style={{ textDecoration: "none" }}
                className="mx-5"
              >
                Learn More <i class="fa-solid fa-arrow-right"></i>
              </a>{" "}
            </div>
            <div>
              <a href="" style={{ textDecoration: "none" }}>
                <img src="/media/images/googlePlayBadge.svg" alt="Play store" />
              </a>
              <a href="" style={{ textDecoration: "none" }} className="mx-5">
                <img src="/media/images/appStoreBadge.svg" alt="App store" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LeftSection;
