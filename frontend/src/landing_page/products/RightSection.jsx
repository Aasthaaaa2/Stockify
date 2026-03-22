function RightSection({ imageUrl, productName, productDescription, learnMore }) {
  return ( 
    <div className="container-fluid spacing">
      <div className="row align-items-center">

        {/* Content section */}
        <div className="col-12 col-md-5 p-md-5 mt-3 mt-md-0" style={{ marginTop: "8em"}}>
          <h3 className="text-muted">{productName}</h3>
          <p>{productDescription}</p>
          <div>
            <a href={learnMore} style={{ textDecoration: "none" }}>
              Learn More <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>

        {/* Spacer (desktop only) */}
        <div className="d-none d-md-block col-md-1"></div>

        {/* Image section */}
        <div className="col-12 col-md-6 text-center text-md-end mt-4 mt-md-0">
          <img
            src={imageUrl}
            alt="Products_Image"
            style={{ width: "80%" }}
            className="img-fluid d-md-inline-block"
          />
        </div>

      </div>
    </div>
  );
}

export default RightSection;
