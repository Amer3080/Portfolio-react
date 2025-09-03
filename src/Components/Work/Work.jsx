import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { FaHeart, FaRegEye, FaShareAlt } from "react-icons/fa";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Work-Style.css";

function Work() {
  const [showMore, setShowMore] = useState(false);
  const handleShowMore = () => {
    setShowMore(true);
  };
  return (
    <div className="d-lg-flex d-block flex-column justify-content-center mx-5">
      <div className="mt-3 mx-5">
        {" "}
        <p className="aboutTitle">MY WORK</p>
        <h4 className="aboutHeading">RECENT WORK</h4>
      </div>
      <div>
        <Tabs
          defaultActiveKey="graphic design"
          id="uncontrolled-tab-example"
          className="mb-5 mx-5 w-75">
          <Tab
            eventKey="graphic design"
            title="Graphic Design"
            className="container m-auto">
            <div className="row d-flex justify-content-center gap-4">
              <div className="custom-card one col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="custom-card two col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="custom-card three col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="custom-card four col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="col-9 ms-4 mb-4 ">
                {showMore && (
                  <div className="container">
                    <div className="row gap-4">
                      <div className="custom-card five col-6">
                        <h3> Work 02</h3>
                        <span>Animation</span>
                        <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                          <FaHeart />
                          <FaShareAlt />
                          <FaRegEye />
                        </div>
                      </div>
                      <div className="custom-card six col-6">
                        <h3> Work 02</h3>
                        <span>Animation</span>
                        <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                          <FaHeart />
                          <FaShareAlt />
                          <FaRegEye />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {!showMore && (
                  <button
                    className="bg-primary text-light rounded px-4 py-3 fs-6 mb-4 border border-0"
                    onClick={handleShowMore}>
                    Show More
                  </button>
                )}
              </div>
            </div>{" "}
          </Tab>
          <Tab eventKey="app" title="App">
            <div className="row d-flex justify-content-center gap-4">
              <div className="custom-card one col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="custom-card two col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="custom-card three col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="custom-card four col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="col-9 ms-5 mb-4">
                {showMore && (
                  <div className="container">
                    <div className="row  gap-4">
                      <div className="custom-card five col-6">
                        <h3> Work 02</h3>
                        <span>Animation</span>
                        <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                          <FaHeart />
                          <FaShareAlt />
                          <FaRegEye />
                        </div>
                      </div>
                      <div className="custom-card six col-6">
                        <h3> Work 02</h3>
                        <span>Animation</span>
                        <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                          <FaHeart />
                          <FaShareAlt />
                          <FaRegEye />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {!showMore && (
                  <button
                    className="bg-primary text-light rounded px-4 py-3 fs-6 mb-4 border border-0"
                    onClick={handleShowMore}>
                    Show More
                  </button>
                )}
              </div>
            </div>{" "}
          </Tab>
          <Tab eventKey="software" title="Software">
            <div className="row d-flex justify-content-center gap-4">
              <div className="custom-card one col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="custom-card two col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="custom-card three col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="custom-card four col-6">
                <h3> Work 02</h3>
                <span>Animation</span>
                <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                  <FaHeart />
                  <FaShareAlt />
                  <FaRegEye />
                </div>
              </div>
              <div className="col-9 ms-5 mb-4">
                {showMore && (
                  <div className="container">
                    <div className="row gap-4">
                      <div className="custom-card five col-6">
                        <h3> Work 02</h3>
                        <span>Animation</span>
                        <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                          <FaHeart />
                          <FaShareAlt />
                          <FaRegEye />
                        </div>
                      </div>
                      <div className="custom-card six col-6">
                        <h3> Work 02</h3>
                        <span>Animation</span>
                        <div className="w-50 h-50 d-flex justify-content-around align-items-end fs-3 text-light">
                          <FaHeart />
                          <FaShareAlt />
                          <FaRegEye />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {!showMore && (
                  <button
                    className="bg-primary text-light rounded px-4 py-3 fs-6 mb-4 border border-0"
                    onClick={handleShowMore}>
                    Show More
                  </button>
                )}
              </div>
            </div>{" "}
          </Tab>
        </Tabs>
      </div>
    </div>
  );
}
export default Work;
