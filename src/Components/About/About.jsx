import React from "react";
import { FaDatabase, FaRegLightbulb } from "react-icons/fa";
import { FaEarthAmericas } from "react-icons/fa6";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import "./About-Style.css";
function About() {
  return (
    <div className="px-5 mx-5 py-5 mt-5 d-lg-flex d-block flex-column justify-content-center">
      <p className="aboutTitle">About us</p>
      <h4 className="aboutHeading">WHO AM I?</h4>
      <p className="aboutText">
        <strong className="me-1">Hi Im Jackson Ford</strong>On her way she met a copy. The copy
        warned the Little Blind Text, that where it came from it would have been
        rewritten a thousand times and everything that was left from its origin
        would be the word (and) and the Little Blind Text should turn around and
        return to its own, safe country.
      </p>
      <p className="aboutText">
        Even the all-powerful Pointing has no control about the blind texts it
        is an almost unorthographic life One day however a small line of blind
        text by the name of Lorem Ipsum decided to leave for the far World of
        Grammar.
      </p>
      <div className="container">
        <div className="row d-flex justify-content-evenly mt-5 pt-2">
          <div className="col-sm-10 col-md-5 col-xl-2 shadow-lg p-3 mb-5 bg-body-tertiary rounded border border-top-0 border-start-0 border-end-0 border-primary border-3 pt-4">
            <FaRegLightbulb className=" text-primary fs-2" />
            <h4 className="fs-6 pt-4">Graphic Design</h4>
          </div>
          <div className="col-sm-10 col-md-5 col-xl-2 shadow-lg p-3 mb-5 bg-body-tertiary rounded border border-top-0 border-start-0 border-end-0 border-danger border-3 pt-4">
            <FaEarthAmericas className=" text-danger fs-2" />
            <h4 className="fs-6 pt-4">Web Design</h4>
          </div>
          <div className="col-sm-10 col-md-5 col-xl-2 shadow-lg p-3 mb-5 bg-body-tertiary rounded border border-top-0 border-start-0 border-end-0 border-warning border-3 pt-4">
            <FaDatabase className=" text-warning fs-2" />
            <h4 className="fs-6 pt-4">Software</h4>
          </div>
          <div
            className="col-sm-10 col-md-5 col-xl-2 shadow-lg p-3 mb-5 bg-body-tertiary rounded border border-top-0 border-start-0 border-end-0 border-3 pt-4"
            style={{ borderBottomColor: "blueviolet" }}>
            <MdOutlinePhoneAndroid
              className="fs-2"
              style={{ color: "blueviolet" }}
            />
            <h4 className="fs-6 pt-4">Application</h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
