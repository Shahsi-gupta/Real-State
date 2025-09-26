import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { FaCheck } from "react-icons/fa6";

const App = () => {
  return (
    <div>
      <header className="container-fluid  shadow-lg sticky-top bg-white  z-3">
        <nav className="navbar navbar-expand-lg px-4 position-relative">
          <a className="navbar-brand" href="#">
            <img
              src="	https://smartcitymohaliplots.realtynivesh.com/Logo.svg"
              alt="Smart City"
              width="80"
            />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span class="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end gap-5"
            id="navbarNav"
          >
            <ul className="navbar-nav gap-3">
              <li className="nav-item">
                <a className="nav-link" href="#overview">
                  Overview
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#project-higlight">
                  Project Highlights
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#Site-plan">
                  Site Plan
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#location">
                  Location
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#price-list">
                  Price List
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#gallery">
                  Gallery
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Contact Us
                </a>
              </li>
            </ul>
            <div className="d-none d-lg-flex  gap-2">
              <button
                className="btn btn-success"
                data-bs-toggle="modal"
                data-bs-target="#bookonline"
              >
                Book Online
              </button>
              <a
                href="tel:9896216660"
                className="btn btn-outline-warning  fw-bold"
              >
                Call us at: 9896216660
              </a>
            </div>
          </div>
        </nav>
      </header>

      <div className="modal fade" id="bookonline">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Enquriry Now</h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form>
                <p>
                  Feel free to contact us if you need any assistance, any help
                  or another question.
                </p>
                <div className="mb-3">
                  <input type="text" placeholder="Name" class="form-control" />
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Email"
                  />
                </div>

                <div className="input-group mb-3 ">
                  <div className="input-group">
                    <span className="input-group-text">+91</span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="phone no"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <textarea
                    className="form-control"
                    placeholder="message"
                    rows="3"
                  ></textarea>
                </div>
                <div className="mt-3 enquiry-btn ">
                  <button type="submit" className="btn btn-success">
                    Send
                  </button>
                </div>
              </form>
              <p></p>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div
          id="carouselExampleIndicators"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="	https://smartcitymohaliplots.realtynivesh.com/img/banner1.jpg"
                className="d-block w-100"
                alt="Slide 1"
              />
            </div>
            <div className="carousel-item">
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/img/banner2.jpg"
                className="d-block w-100"
                alt="Slide 2"
              />
            </div>
            <div className="carousel-item">
              <img
                src="	https://smartcitymohaliplots.realtynivesh.com/img/banner3.jpg"
                className="d-block w-100"
                alt="Slide 3"
              />
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      <section className="container-fluid book-visit ">
        <div className="container py-2">
          <h4>Are you interested in FREE Site Visit</h4>

          <form
            action=""
            className="bannerform  d-flex flex-wrap gap-4 justify-content-start"
          >
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder=" Name"
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Phone no"
                required
              />
            </div>

            <div className="mb-3">
              <button type="submit" className="btn btn-success">
                BOOK A FREE VISIT SITE
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="container-fluid overview " id="overview">
        <div className="container py-5">
          <div className="row align-items-center ">
            <div className="col-lg-6 col-12  mb-lg-0 px-lg-5 mt-0">
              <img
                src="	https://smartcitymohaliplots.realtynivesh.com/img/1.jpeg"
                alt=""
                className="img-fluid "
              />
            </div>
            <div className="col-lg-6 col-12 px-lg-0 px-lg-3">
              <h2 style={{ color: "#306598" }}>Project Overview</h2>

              <p className="mt-2 ">
                Smart City Mohali is a 22-acre fully integrated plotted
                development project in Banur-Landran Road Mohali, that includes
                446 Residential plots Near Aero City & IT City Mohali with
                exceptional amenities and intelligent landscaping. The project
                provides excellent family living options as well as first-rate
                recreational facilities and amenities to make your life easier.
                This property has something for everyone, from the clubhouse to
                the indoor game area, children's playground, yoga & meditation
                hall, party hall, business center, and cafeteria.
              </p>

              <p className="fs-6">
                Smart City Mohali is a 100% clear title project and a
                bank-approved plot with a full campus compounded wall, an
                underground EB line, grand elevation architecture, and more.
                Smart City Mohali will be an ideal place to live with your
                family as well as work and play.
              </p>

              <ul className="py-2 px-0 list-unstyled">
                <li className="py-2">
                  <FaCheck style={{ color: "#306598" }} />
                  Plot Size - 88/100/110/137 sq.Yards{" "}
                </li>
                <li className="py-2">
                  <FaCheck style={{ color: "#306598" }} /> Price Starts From - ₹
                  25.60 Lakhs
                </li>
                <li className="py-2">
                  <FaCheck style={{ color: "#306598" }} /> RERA Approved
                </li>
                <li className="py-2">
                  <FaCheck style={{ color: "#306598" }} /> Possession -
                  Immediate
                </li>
              </ul>

              <button
                className="btn btn-success py-2 mt-1"
                style={{ width: "200px", borderRadius: "10px" }}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        className="container-fluid "
        id="project-higlight"
        style={{ backgroundColor: "#f3f3f3" }}
      >
        <div className="container plot ">
          <div className="row">
            <div className="col-12">
              <h4 className="text-center text-success py-3">
                MORE THAN JUST A PLOT
              </h4>
              <p>
                Everything one can find in terms of comfort and convenience is
                what you can expect at this prestigious project. To achieve
                this, Smart City Mohali,Near Aerocity Mohali Plots an array of
                unparalleled facilities that ooze out comfort and conveniences
                that smack luxury to give life a new direction to effortless
                living.
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4">
              <div className="d-flex align-items-center gap-3 mt-4">
                <img
                  src="https://smartcitymohaliplots.realtynivesh.com/icon/aments2.png"
                  alt=""
                />
                <h5>24x7 Security</h5>
              </div>
              <div className="d-flex align-items-center gap-3 mt-4">
                <img
                  src="https://smartcitymohaliplots.realtynivesh.com/icon/aments5.png"
                  alt=""
                />
                <h5>Close to Educational Institutions</h5>
              </div>
              <div className="d-flex align-items-center gap-3 mt-4">
                <img
                  src="https://smartcitymohaliplots.realtynivesh.com/icon/aments7.png"
                  alt=""
                />
                <h5>Kids play area</h5>
              </div>
              <div className="d-flex align-items-center gap-3 mt-4">
                <img
                  src="https://smartcitymohaliplots.realtynivesh.com/icon/aments16.jpg"
                  alt=""
                />
                <h5>Near Aero City & IT City Mohali</h5>
              </div>
            </div>

            <div className="col-md-4">
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/img/269x514%20pixels.jpg"
                alt=""
              />
            </div>
            <div className="col-md-4">
              <div className="d-flex align-items-center gap-3 mt-4">
                <img
                  src="https://smartcitymohaliplots.realtynivesh.com/icon/aments13.png"
                  alt=""
                />
                <h5>Part of 22 Acres Township</h5>
              </div>
              <div className="d-flex align-items-center gap-3 mt-4">
                <img
                  src="https://smartcitymohaliplots.realtynivesh.com/icon/aments3.png"
                  alt=""
                />
                <h5>400+ Residences</h5>
              </div>
              <div className="d-flex align-items-center gap-3 mt-4">
                <img
                  src="https://smartcitymohaliplots.realtynivesh.com/icon/aments20.jpg"
                  alt=""
                />
                <h5>Well-connected by Road & Rail</h5>
              </div>
              <div className="d-flex align-items-center gap-3 mt-4">
                <img
                  src="https://smartcitymohaliplots.realtynivesh.com/icon/aments22.jpg"
                  alt=""
                />
                <h5>Avenue Plantations</h5>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid">
        <div className="container px-5">
          <div className="row mt-5">
            <div className="col-12 d-grid justify-content-center align-items-center">
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/11.jpg"
                alt=""
                className="img-fluid stamp-image1"
              />
              <h4 className="fs-6 p-2">PBRERA-SAS81-PR0693</h4>
            </div>
          </div>
          <hr />

          <div className="row">
            <div className="col-12">
              <p>
                Bring your dream home to life at SmartCity, a project that has
                the best gated community plots in Mohali. Perfectly located,
                thoughtfully developed, and the best value for money property of
                sale near AeroCity Mohali, are the highlights of this stellar
                project.
              </p>

              <p>
                With a host of amenities like compound walls, street lighting,
                independent drinking water connections, and childrens park to
                name a few, SmartCity is the ideal space to build a home that
                nourishes your family and bring prosperity to your life.
              </p>

              <h6 className="fw-bold">
                Registry Ready Plots Rera No - PBRERA-SAS81-PR0693
              </h6>
            </div>
          </div>

          <div className="row mt-5 gap-5 text-center">
            <div
              className="col-md-3 shadow-lg p-3 d-flex flex-column justify-content-center align-items-center"
              style={{ width: "230px", height: "210px" }}
            >
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/plot.png"
                alt=""
                className="stamp-image2"
              />
              <h5>446</h5>
              <h5>PLOTS</h5>
            </div>

            <div
              className="col-md-3 shadow-lg p-3 d-flex flex-column justify-content-center align-items-center"
              style={{ width: "230px", height: "210px" }}
            >
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/management.png"
                alt=""
                className="stamp-image2"
              />
              <h5>22</h5>
              <h5>ACRES</h5>
            </div>

            <div
              className="col-md-3 shadow-lg p-3 d-flex flex-column justify-content-center align-items-center"
              style={{ width: "230px", height: "210px" }}
            >
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/amenities.png"
                alt=""
                className="stamp-image2"
              />
              <h5>20</h5>
              <h5>
                Lifestyle <br /> Amenities
              </h5>
            </div>

            <div
              className="col-md-3 shadow-lg p-3 d-flex flex-column justify-content-center align-items-center"
              style={{ width: "230px", height: "210px" }}
            >
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/rupee.png"
                alt=""
                className="stamp-image2"
              />
              <h5>20</h5>
              <h5>LAKHS</h5>
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-12 text-center">
              <h3 style={{ color: "#306598" }}>PRICE LIST</h3>
            </div>
          </div>
          <hr />

          <div className="row ">
            <div className="col-12 text-center">
              <h6 style={{ color: "#306598" }}>AVAIL LIMITED PERIOD OFFERS</h6>
            </div>
          </div>

          <div className="col-12 table-responsive mt-4" id="price-list">
            <table className="table table-bordered text-center align-middle">
              <thead>
                <tr>
                  <th
                    colSpan="2"
                    style={{ color: "white", backgroundColor: "#306598" }}
                  >
                    SMART CITY Plots Near Aero City Mohali Landran-Banur Road{" "}
                    <br />
                    <small className="fw-normal">
                      Register To Unlock Special Offer Prices Now
                    </small>
                  </th>
                </tr>

                <tr>
                  <th style={{ color: "white", backgroundColor: "#306598" }}>
                    Plot size
                  </th>
                  <th style={{ color: "white", backgroundColor: "#306598" }}>
                    price
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td style={{ backgroundColor: "#eaeaea" }}>80 sq. Yards</td>
                  <td>
                    <button className="btn btn-dark">🔒 Unlock Price</button>
                  </td>
                </tr>

                <tr>
                  <td style={{ backgroundColor: "#eaeaea" }}>120 sq. Yaeds</td>
                  <td>
                    <button className="btn btn-dark">🔒 Unlock Price</button>
                  </td>
                </tr>

                <tr>
                  <td style={{ backgroundColor: "#eaeaea" }}>130 sq.Yaeds</td>
                  <td>
                    <button className="btn btn-dark">🔒 Unlock Price</button>
                  </td>
                </tr>

                <tr>
                  <td style={{ backgroundColor: "#eaeaea" }}>140 sq.Yards</td>
                  <td>
                    <button className="btn btn-dark">🔒 Unlock Price</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="container-fluid">
        <div className="container text-center mt-5">
          <img
            src="https://smartcitymohaliplots.realtynivesh.com/img/Site%20visit%20slide%202.jpg"
            alt=""
          />
        </div>
      </section>

      <section className="container-fluid">
        <div className="container mt-4">
          <h2 className="text-center fs-3 " style={{ color: "#306598" }}>
            HIGHLIGHTS OF SMARTCITY
          </h2>
        </div>
        <hr />

        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <div className=" text-center gap-3 mt-4">
                <img src="/img1.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  Ready To Construct Plots Starting At 20 Lakhs*
                </p>
              </div>

              <div className="  text-center gap-3 mt-4">
                <img src="/img2.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  446 Residential Plots Spanning Across 22 Acres
                </p>
              </div>

              <div className="  text-center gap-3 mt-4">
                <img src="/img3.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  2 Km from Patiala Road Toll Booth
                </p>
              </div>

              <div className="  text-center gap-3 mt-4">
                <img src="/img4.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  Premium & Affordable Plots Near Aerocity Mohali
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className=" text-center gap-3 mt-4">
                <img src="/img5.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  Premium Small Size Plots Nestled Amidst Abundant Greenery
                </p>
              </div>

              <div className="  text-center gap-3 mt-4">
                <img src="/img6.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  Just 5 Mins Drive From Infosys & IT City Mohali
                </p>
              </div>

              <div className="  text-center gap-3 mt-4">
                <img src="/img7.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  5 Min From Amity University & Chitkara University
                </p>
              </div>

              <div className="  text-center gap-3 mt-4">
                <img src="/img8.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  Major Upcoming Infrastructure Development Projects by Punjab
                  Govt.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className=" text-center gap-3 mt-4">
                <img src="/img9.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  Multiple Landscaped Gardens & Walking Track
                </p>
              </div>

              <div className="  text-center gap-3 mt-4">
                <img src="/img10.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  10 Mins Drive From Chandigarh International Airport
                </p>
              </div>

              <div className="  text-center gap-3 mt-4">
                <img src="/img11.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  Excellent connectivity to Punjab/HP/Haryana Via PR-7
                </p>
              </div>

              <div className="  text-center gap-3 mt-4">
                <img src="/img12.png" alt="" />
                <p style={{ fontSize: "14px" }}>
                  Ready To Register With Bank Loan Assistance
                </p>
              </div>
            </div>

            <div className="text-center mt-5">
              <button
                className="btn btn-warning fw-bold booking-site"
                style={{ width: "200px", height: "40px" }}
                data-bs-toggle="modal"
                data-bs-target="#bookonline"
              >
                Book Site Visit
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid ">
        <div className="container text-center mt-5 ">
          <div className="row">
            <div className="col-12">
              <h2 style={{ color: "#306598" }}>
                Experience The Location of SMART CITY Project
              </h2>
              <p>
                Checkout the videos to know more about the 22 Acres Plotted
                Development & Prime Location Advantages it has to offer.
              </p>
            </div>
          </div>

          <div className="row ">
            <div className="col-12 col-md-6 mb-2 ">
              <iframe
                width="500"
                height="315"
                src="https://www.youtube.com/embed/nt_16YTQGZs?si=cCfc4TL5DaAx36Ul"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              ></iframe>
            </div>

            <div className="  col-12 col-md-6 mb-2 ">
              <iframe
                width="500"
                height="315"
                src="https://www.youtube.com/embed/_ysF60THjzs?si=3njUdsUFAzL2--vl"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid" id="Site-plan">
        <div className="container text-center mt-5">
          <h3 style={{ color: "#306598" }}>SITE PLAN</h3>
          <p>
            Adj. Bharat Petrol Pump, Near Upcoming Aerocity Extension, Mohali
          </p>

          <img
            src="	https://smartcitymohaliplots.realtynivesh.com/site-map-1-scaled.jpg "
            alt=""
            style={{ width: "600px", marginBottom: "20px" }}
          />

          <div className="text-center mt-3 mb-3">
            <button
              className="btn btn-warning fw-bold booking-site"
              style={{ width: "200px", height: "40px" }}
              data-bs-toggle="modal"
              data-bs-target="#bookonline"
            >
              Download Brochure
            </button>
          </div>
        </div>
      </section>

      <section className="container-fluid" id="location">
        <div className="container text-center mt-5">
          <h3 style={{ color: "#306598" }}>LOCATION</h3>
          <p>
            Your Dream Home Awaits you to Own Exquisite Site in the Smart City.
          </p>

          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/location-map.jpg"
                alt="Location Map"
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid mt-5">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3435.2051190601146!2d76.71211177416654!3d30.571754493397318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fc33f33088f15%3A0xf22939ccde55bb20!2sSmart%20city%20mohali!5e0!3m2!1sen!2sin!4v1752747202527!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: "0" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

      <section className="container-fluid ">
        <div className="container ">
          <h3 className="mt-5 text-center" style={{ color: "#306598" }}>
            IMPOTANT LANDMARK
          </h3>

          <div className="accordion" id="accordionExample">
            <div className="accordion-item ">
              <h2 className="accordion-header">
                <button
                  className="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                >
                  -KEY LOCATION
                </button>
              </h2>
              <div
                id="collapseOne"
                className="accordion-collapse collapse "
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body lh-1 py-4 ">
                  <p>Infosys Mohali</p>
                  <p>iT city mohali</p>
                  <p>Aero city mohali</p>
                  <p>Chandigarh internationl Airport </p>
                  <p>Amity Univercity </p>
                  <p>Chitkara Univercity </p>
                  <p>Plaksha Univercity </p>
                  <p>CGC Landran </p>
                  <p>Manav Rachna International School</p>
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  -SCHOOL
                </button>
              </h2>
              <div
                id="collapseTwo"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body lh-1">
                  <p>Sri Kumaran School</p>
                  <p>Delhi Public School</p>
                  <p>Jain International School</p>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  -HOSPITAL
                </button>
              </h2>
              <div
                id="collapseThree"
                className="accordion-collapse collapse"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body lh-1">
                  <p>Neelam Hospital</p>
                  <p>Fortis Hospital Mohali</p>
                  <p>Civil Hospital Banur</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid">
        <div className="container">
          <h4 className="mt-5 text-center" style={{ color: "#306598" }}>
            FAQS
          </h4>
          <p className="text-center">
            Your Dream Home Awaits you to Own Exquisite Site in the Smart City
            Mohali Project.
          </p>

          <div className="accordion" id="accordionExample">
            {[
              {
                id: "located",
                question: "--Where is it located?",
                answer:
                  "SMART CITY Plotted Development is located Off Main Road - South Mohali.",
              },
              {
                id: "aerocity",
                question: "-How far is SMART CITY From Aero City?",
                answer:
                  "The project is just a 5 Mins Drive Away from the Aero City & IT City Mohali.",
              },
              {
                id: "plotunit",
                question: "-How Many Plot units are there?",
                answer: "SMART CITY offers 446 premium plots Near Aero City.",
              },
              {
                id: "landarea",
                question: "-What is the total land area?",
                answer: "The unique plotted development spans across 22 acres.",
              },
              {
                id: "areaplot",
                question: "-What is the area of the plots?",
                answer: "The area of plots ranges from 80 Gaz To 150 Gaz.",
              },
              {
                id: "readyplot",
                question: "-Are the plots ready to register?",
                answer: "Yes, the plots are ready to register.",
              },
            ].map((item) => (
              <div className="accordion-item" key={item.id}>
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#${item.id}`}
                    aria-expanded="false"
                    aria-controls={item.id}
                  >
                    {item.question}
                  </button>
                </h2>
                <div
                  id={item.id}
                  className="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body lh-1">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-fluid mt-5" id="gallery">
        <div className="container">
          <div className="row">
            <h4 className="text-center" style={{ color: "#306598" }}>
              PROJECT GALLERY
            </h4>
          </div>

          <div className="row ">
            <div className="col-sm-6 col-md-3 col-lg-3 item ">
              <a
                href="https://smartcitymohaliplots.realtynivesh.com/cons/1.jpeg"
                data-lightbox="photos"
              >
                <img
                  className="img-fluid mt-4"
                  src="https://smartcitymohaliplots.realtynivesh.com/cons/1.jpeg"
                />
              </a>
            </div>

            <div className="col-sm-6 col-md-3 col-lg-3 item ">
              <a
                href="https://smartcitymohaliplots.realtynivesh.com/cons/2.jpeg"
                data-lightbox="photos"
              >
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/cons/2.jpeg"
                />
              </a>
            </div>

            <div className="col-sm-6 col-md-3 col-lg-3 item ">
              <a
                href="https://smartcitymohaliplots.realtynivesh.com/cons/3.jpeg"
                data-lightbox="photos"
              >
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/cons/3.jpeg"
                />
              </a>
            </div>

            <div className="col-sm-6 col-md-3 col-lg-3 item ">
              <a
                href="https://smartcitymohaliplots.realtynivesh.com/cons/4.jpeg"
                data-lightbox="photos"
              >
                <img
                  className="img-fluid "
                  src="https://smartcitymohaliplots.realtynivesh.com/cons/4.jpeg"
                />
              </a>
            </div>
          </div>

          <div className="row">
            <div className="col-sm-6 col-md-3 col-lg-3 item">
              <a
                href="https://smartcitymohaliplots.realtynivesh.com/cons/5.jpeg"
                data-lightbox="photos"
              >
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/cons/5.jpeg"
                />
              </a>
            </div>

            <div className="col-sm-6 col-md-3 col-lg-3 item">
              <a
                href="https://smartcitymohaliplots.realtynivesh.com/cons/6.jpeg"
                data-lightbox="photos"
              >
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/cons/6.jpeg"
                />
              </a>
            </div>

            <div className="col-sm-6 col-md-3 col-lg-3 item">
              <a
                href="https://smartcitymohaliplots.realtynivesh.com/cons/7.jpeg"
                data-lightbox="photos"
              >
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/cons/7.jpeg"
                />
              </a>
            </div>

            <div className="col-sm-6 col-md-3 col-lg-3 item">
              <a
                href="https://smartcitymohaliplots.realtynivesh.com/cons/8.jpeg"
                data-lightbox="photos"
              >
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/cons/8.jpeg"
                />
              </a>
            </div>
          </div>

          <div className="row mt-4 justify-content-center">
            <div className="col-sm-6 col-md-3 col-lg-3 item">
              <a
                href="https://smartcitymohaliplots.realtynivesh.com/cons/9.jpeg"
                data-lightbox="photos"
              >
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/cons/9.jpeg"
                />
              </a>
            </div>

            <div className="col-sm-6 col-md-3 col-lg-3 item">
              <a
                href="https://smartcitymohaliplots.realtynivesh.com/cons/10.jpeg"
                data-lightbox="photos"
              >
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/cons/10.jpeg"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid bank mt-5">
        <div className="container ">
          <div className="row">
            <h4 className="text-center " style={{ color: "#306598" }}>
              HOME LOAN FACILITY
            </h4>
            <p className="text-center">
              Your Dream Home Awaits you to Own Exquisite Site in the Smart City
              Mohali Project.
            </p>
          </div>

          <div className="row mt-2">
            <div className="col-xs-6 col-sm-6 col-md-2 col-lg-2 shadow-lg ">
              <div className="bank-item">
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/bank/1.png"
                  alt=""
                />
              </div>
            </div>

            <div className="col-xs-6 col-sm-6 col-md-2 col-lg-2 shadow-lg ">
              <div className="bank-item">
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/bank/2.png"
                  alt=""
                />
              </div>
            </div>

            <div className="col-xs-6 col-sm-6 col-md-2 col-lg-2 shadow-lg ">
              <div className="bank-item">
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/bank/3.png"
                  alt=""
                />
              </div>
            </div>

            <div className="col-xs-6 col-sm-6 col-md-2 col-lg-2 shadow-lg ">
              <div className="bank-item">
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/bank/4.png"
                  alt=""
                />
              </div>
            </div>

            <div className="col-xs-6 col-sm-6 col-md-2 col-lg-2 shadow-lg ">
              <div className="bank-item">
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/bank/5.png"
                  alt=""
                />
              </div>
            </div>

            <div className="col-xs-6 col-sm-6 col-md-2 col-lg-2 shadow-lg ">
              <div className="bank-item">
                <img
                  className="img-fluid"
                  src="https://smartcitymohaliplots.realtynivesh.com/bank/6.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid mt-5 ">
        <div className="container last-section">
          <div className="row">
            <div className="col-md-6 ">
              <img
                src="https://smartcitymohaliplots.realtynivesh.com/img/s3.jpg"
                alt=""
                className="img-fluid w-100 m-3"
              />
            </div>

            <div className="col-md-6 mt-5 ">
              <h4 className="text-center" style={{ color: "#306598" }}>
                SCHEDULE YOUR SITE VISIT
              </h4>
              <p>
                If you are interested in a site visit, please contact us
                immediately or visit us at the following link to get assistance
                from our executives and learn more about our project and the
                benefits you will receive here with us.
              </p>

              <div className="row d-flex justify-content-center gap-3  text-center mt-3 mb-3">
                <button
                  className="btn btn-warning fw-bold booking-site"
                  style={{ width: "200px", height: "40px" }}
                  data-bs-toggle="modal"
                  data-bs-target="#bookonline"
                >
                  Download Brochure
                </button>

                <button
                  className="btn btn-warning fw-bold booking-site"
                  style={{ width: "200px", height: "40px" }}
                  data-bs-toggle="modal"
                  data-bs-target="#bookonline"
                >
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer
        className="container-fluid mt-5 "
        style={{ backgroundColor: "#306598" }}
      >
        <div className="container ">
          <div className="row   ">
            <div className="col-md-6 text-right text-left-xs mt-5 ">
              <p style={{ color: "white" }}>
                SPECIAL LAUNCH OFFERS ON <br />
                LIMITED INVETORY
              </p>
            </div>

            <div
              className="col-md-6 text-center text-left-xs mt-5 "
              style={{ color: "white" }}
            >
              <p>
                <b>Phone:</b>:+9197980794834
                <br />
                <b>Site Addresh</b>
                <br />
                "NH-205A, Banur-Landran Road,"
                <br />
                "Adj. Bharat Petrol Pump, Near Upcoming Aerocity Extension,"
                <br />
                "Mohali"
              </p>
            </div>
          </div>

          <div className="row">
            <div
              className=" footer-anchor col-md-10 col-md-offset col-sm-offset-2 text-center"
              style={{ color: "white" }}
            >
              <p>
                "Copyright © 2022 - Smartcity. All Rights Reserved."
                <br />
                <a href="">Terms & Conditions</a>|<a href="">Privacy Policy</a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
