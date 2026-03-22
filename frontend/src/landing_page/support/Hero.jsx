function Hero() {
  return (
    <div className="container-fluid py-5 spacing" style={{ backgroundColor: "#f2f2f2" }}>
      <div className="row justify-content-center">
        <div className="col-md-8">

          <h2 className="mb-4">Support Portal</h2>

          <div className="input-group input-group-lg">
            <span className="input-group-text bg-white">
              <i className="fa-solid fa-magnifying-glass"></i>
            </span>

            <input
              type="text"
              className="form-control fs-6 p-3"
              placeholder="Eg: How do I open my account, How do I activate F&O..."
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;

