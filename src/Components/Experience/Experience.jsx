import React from "react";
import ProgressBar from "react-bootstrap/ProgressBar";
import "./Experience-Style.css";
function Experience() {
  return (
    <div className="px-5 mx-5 py-5 mt-5 d-lg-flex d-block flex-column justify-content-center h-75">
      <div className="my-5 mx-5 ">
        <p className="aboutTitle">MY SPECIALTY</p>
        <h4 className="aboutHeading">MY SKILLS</h4>
        <p className="aboutText">
          The Big Oxmox advised her not to do so, because there were thousands
          of bad Commas, wild Question Marks and devious Semikoli, but the
          Little Blind Text didn’t listen. She packed her seven versalia, put
          her initial into the belt and made herself on the way.
        </p>
      </div>
      <div className="container ">
        <div className="row d-flex justify-content-evenly">
          <div className="col-sm-12 col-lg-5">
            <p>Photoshop</p>
            <ProgressBar variant="primary" now={40} />
            <p>HTML5</p>
            <ProgressBar variant="warning" now={20} />
            <p>WordPress</p>
            <ProgressBar variant="success" now={60} />
          </div>
          <div className="col-sm-12 col-lg-5">
            <p>jQuery</p>
            <ProgressBar variant="danger" now={40} />
            <p>CSS3</p>
            <ProgressBar variant="info" now={20} />
            <p>SEO</p>
            <ProgressBar variant="dark " now={60} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;
