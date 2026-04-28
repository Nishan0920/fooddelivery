import React from "react";

const Carousel = () => {
  return (
    <div
      id="carouselExampleIndicators"
      className="carousel slide position-relative"
      data-bs-ride="carousel"
    >
      {/* Indicators */}
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="0"
          className="active"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="1"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide-to="2"
        ></button>
      </div>

      {/* Slides */}
      <div className="carousel-inner rounded-lg overflow-hidden">
        <div className="carousel-item active">
          <img
            src="/biryani1.png"
            className="d-block w-100"
            style={{
              height: "500px",
              objectFit: "cover",
              filter: "brightness(50%)",
            }}
            alt="First"
          />
        </div>

        <div className="carousel-item">
          <img
            src="/burger1.png"
            className="d-block w-100"
            style={{
              height: "500px",
              objectFit: "cover",
              filter: "brightness(50%)",
            }}
            alt="Second"
          />
        </div>

        <div className="carousel-item">
          <img
            src="/pizza1.png"
            className="d-block w-100"
            style={{
              height: "500px",
              objectFit: "cover",
              filter: "brightness(50%)",
            }}
            alt="Third"
          />
        </div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleIndicators"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleIndicators"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>

      <div
        className="position-absolute start-50 translate-middle-x"
        style={{
          bottom: "40px",
          zIndex: 10,
          width: "60%",
        }}
      >
        <input
          className="form-control form-control-lg shadow"
          type="search"
          placeholder="Search food..."
        />
      </div>
    </div>
  );
};

export default Carousel;
