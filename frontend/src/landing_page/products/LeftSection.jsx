function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
  imgWidth,
  imgHeight
}) {
  return ( 
    <div className="container-fluid spacing" >
      <div className="row align-items-center">

        {/* Image section */}
        <div className="col-12 col-md-6 p-3 p-md-5 mb-4 text-center text-md-start">
          <img
            src={imageUrl}
            alt="Products_Image"
            width={imgWidth}
            height={imgHeight}
            className="img-fluid d-md-inline-block"
          />
        </div>

        {/* Spacer (desktop only) */}
        <div className="d-none d-md-block col-md-1"></div>

        {/* Content section */}
        <div className="col-12 col-md-5 p-3 p-md-5 mt-3 mt-md-5">
          <h3 className="text-muted">{productName}</h3>
          <p>{productDescription}</p>

          <div>
            <a
              href={tryDemo}
              className="d-block d-md-inline"
              style={{ textDecoration: "none" }}
            >
              Try Demo <i className="fa-solid fa-arrow-right"></i>
            </a>

            <a
              href={learnMore}
              className="d-block d-md-inline ms-md-4"
              style={{ textDecoration: "none" }}
            >
              Learn More <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>

          <div className="mt-3">
            <a href={googlePlay} className="d-block d-md-inline">
              <img src="/media/images/googlePlayBadge.svg" />
            </a>

            <a href={appStore} className="d-block d-md-inline ms-md-4">
              <img src="/media/images/appstoreBadge.svg" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default LeftSection;
