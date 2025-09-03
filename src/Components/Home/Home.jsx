import Carousel from "react-bootstrap/Carousel";
import { Link } from "react-router-dom";
import { FaDownload } from "react-icons/fa6";
import "./Home-Style.css";
function Home() {
  return (
    <Carousel fade indicators={false} controls={false} className="100-vh">
      <Carousel.Item>
        <div className="imageOne vh-100"></div>
        <Carousel.Caption className="text-dark d-flex flex-column justify-content-center align-items-center text-center align-items-md-start text-md-start h-100 w-75">
          <h1>
            Hi! <br />
            Im Jackson.
          </h1>
          <p>
            100% html5 bootstrap templates Made <br /> By{" "}
            <Link href={`Colorlib.com`} className="link">
              Colorlib.com
            </Link>
          </p>
          <button>
            DOWNLOAD CV <FaDownload />
          </button>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <div className="imageTwo vh-100"></div>
        <Carousel.Caption className="text-dark d-flex flex-column justify-content-center align-items-center text-center align-items-md-start text-md-start h-100 w-75">
          <h1>
            I am <br />a Designer{" "}
          </h1>
          <p>
            100% html5 bootstrap templates Made <br /> By{" "}
            <Link href={`Colorlib.com`} className="link">
              Colorlib.com
            </Link>
          </p>
          <button>
            DOWNLOAD CV <FaDownload />
          </button>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Home;
