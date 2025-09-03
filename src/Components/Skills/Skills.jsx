import { FaPencilAlt } from "react-icons/fa";
import "./Skills-Style.css";

function Skills() {
  return (
    <div className=" px-3  pt-2  d-lg-flex d-block flex-column justify-content-center">
      <div className="mt-3 mx-5">
        {" "}
        <p className="aboutTitle">EXPERIENCE</p>
        <h4 className="aboutHeading">WORK EXPERIENCE</h4>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-10">
            <ul className="cbp_tmtimeline">
              <li>
                <div className="cbp_tmicon bg-primary">
                  <FaPencilAlt className="fs-5 text-light" />
                </div>
                <div className="cbp_tmlabel">
                  <h2>
                    <a href="javascript:void(0);">Full Stack Developer</a>{" "}
                    <span>2017-2018</span>
                  </h2>
                  <p>
                    Tolerably earnestly middleton extremely distrusts she boy
                    now not. Add and offered prepare how cordial two promise.
                    Greatly who affixed suppose but enquire compact prepare all
                    put. Added forth chief trees but rooms think may.
                  </p>
                </div>
              </li>
              <li>
                <div className="cbp_tmicon bg-danger">
                  {" "}
                  <FaPencilAlt className="fs-5 text-light" />
                </div>
                <div className="cbp_tmlabel">
                  <h2>
                    <a href="javascript:void(0);">
                      Front End Developer at Google Company
                    </a>{" "}
                    <span>2017-2018</span>
                  </h2>
                  <p>
                    Even the all-powerful Pointing has no control about the
                    blind texts it is an almost unorthographic life One day
                    however a small line of blind text by the name of Lorem
                    Ipsum decided to leave for the far World of Grammar.
                  </p>
                </div>
              </li>
              <li>
                <div className="cbp_tmicon bg-warning">
                  {" "}
                  <FaPencilAlt className="fs-5" />
                </div>
                <div className="cbp_tmlabel">
                  <h2>
                    <a href="javascript:void(0);">System Analyst</a>{" "}
                    <span>2017-2018</span>
                  </h2>
                  <p>
                    Even the all-powerful Pointing has no control about the
                    blind texts it is an almost unorthographic life One day
                    however a small line of blind text by the name of Lorem
                    Ipsum decided to leave for the far World of Grammar.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
