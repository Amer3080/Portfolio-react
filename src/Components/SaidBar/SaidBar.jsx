import photo from "../../assets/images/about-BgAkqdr2.jpg";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./SaidBar-Style.css";
import Button from "react-bootstrap/Button";
import Offcanvas from "react-bootstrap/Offcanvas";
import { IoMenuSharp } from "react-icons/io5";
import { useState } from "react";
function SaidBar() {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <Navbar expand="lg" className="d-non d-lg-block">
        <Container>
          {/* <Navbar.Toggle aria-controls="basic-navbar-nav" /> */}
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="d-flex flex-column align-items-center text-center mt-4">
              <div>
                <img src={photo} className="rounded-circle" width={"80%"} />
                <h1 className="pt-4 playfair-display-head ">Jackson Ford</h1>
                <p className="quicksand-links d-flex flex-wrap align-items-center justify-content-center">
                  <a className="link-title pe-2">UI/UX/Designer</a> in
                  Philippines
                </p>
              </div>
              <div className="quicksand-links">
                <Nav.Link href="home">Home</Nav.Link>
                <Nav.Link href="about">About</Nav.Link>
                <Nav.Link href="experience">Skills</Nav.Link>
                <Nav.Link href="skills">Experience</Nav.Link>
                <Nav.Link href="work">Work</Nav.Link>
              </div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <div className="d-block d-lg-none">
        <Button
          variant="secondary"
          className="text-dark px-3 py-1 fs-3"
          onClick={handleShow}>
          <IoMenuSharp />
        </Button>

        <Offcanvas show={show} onHide={handleClose}>
          <Offcanvas.Header closeButton>
            <Offcanvas.Title className="d-flex flex-column align-items-center text-center mt-4">
              <div>
                <img src={photo} className="rounded-circle" width={"50%"} />
                <h1 className="pt-4 playfair-display-head">Jackson Ford</h1>
                <p className="quicksand-links d-flex align-items-center justify-content-center">
                  <Nav.Link>UI/UX/Designer</Nav.Link> in Philippines
                </p>
              </div>
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className="d-flex flex-column align-items-center text-center">
            <div className="quicksand-links">
              <Nav.Link href="home">Home</Nav.Link>
              <Nav.Link href="about" className="my-3">
                About
              </Nav.Link>
              <Nav.Link href="experience">Experience</Nav.Link>
              <Nav.Link href="skills" className="my-3">
                Skills
              </Nav.Link>
              <Nav.Link href="work">Work</Nav.Link>
            </div>
          </Offcanvas.Body>
        </Offcanvas>
      </div>
    </>
  );
}

export default SaidBar;

/*
 <div className="vh-100 text-center d-flex flex-column align-items-center mt-5 pt-3">
      <Col xs={6} md={6}>
        <Image src={photo} className="rounded-circle" width={"100%"} />
      </Col>
      <h1 className="pt-4 playfair-display-head">Jackson Ford</h1>
      <p className="quicksand-links">
        <Link>UI/UX/Designer</Link> in Philippines
      </p>
      <div className="d-flex flex-column align-items-center justify-content-around h-25  ">
        <Link className="quicksand-links">Home</Link>
        <Link className="quicksand-links">About</Link>
        <Link className="quicksand-links">Skills</Link>
        <Link className="quicksand-links">Experience</Link>
        <Link className="quicksand-links">Work</Link>
      </div>
    </div>
*/
