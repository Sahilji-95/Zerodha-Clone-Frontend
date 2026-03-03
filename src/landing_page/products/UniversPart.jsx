function UniversPart({ imageUrl, description }) {
  return (
    <div className="container px-5 mt-5">
      <img src={imageUrl} alt="Product" style={{ width: "70%" }} />
      <p className="text-muted mt-4 lh-lg" style={{ fontSize: "14px" }}>
        {description}
      </p>
    </div>
  );
}

export default UniversPart;
