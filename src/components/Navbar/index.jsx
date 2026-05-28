import "./index.css";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaBars } from "react-icons/fa";
import { IoChevronDownSharp } from "react-icons/io5";
// NavbarSection.jsx

function NavbarSection() {
  return (
    <>
      <div className="top-navbar d-flex justify-content-end align-items-center px-4 py-2 mx-auto">
        <div className="d-flex gap-4 top-links">
          <p className="mb-0">Safety & Wellness</p>
          <p className="mb-0">Come work with us</p>
          <p className="mb-0">Parent portal</p>
        </div>
      </div>

      <Navbar expand="lg" className="bg-light custom-navbar py-2">
        <Container className="d-flex justify-content-between align-items-center">
          {/* Logo */}
          <Navbar.Brand href="/">
            <img src="/logo.png" alt="logo" className="logo-image" />
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            className="border-0 shadow-none menu-btn"
          >
            <FaBars className="menu-icon" />
          </Navbar.Toggle>

          <Navbar.Collapse
            id="basic-navbar-nav"
            className="nav-links-container"
          >
            <nav class="navbar d-lg-none">
              <div class="nav-links">
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Services</a>
                <a href="#">Contact</a>
              </div>
            </nav>

            
          </Navbar.Collapse>

          <Nav className="ms-auto d-none d-lg-flex nav-links  d-flex flex-row align-items-center gap-3">
              <Nav.Link
                href="/"
                className="nav-link-text d-flex align-items-center gap-2"
              >
                About Us
                <IoChevronDownSharp />
              </Nav.Link>
              <Nav.Link
                href="/"
                className="nav-link-text d-flex align-items-center gap-2"
              >
                Learning
                <IoChevronDownSharp />
              </Nav.Link>
              <Nav.Link
                href="/"
                className="nav-link-text d-flex align-items-center gap-2"
              >
                Admissions
                <IoChevronDownSharp />
              </Nav.Link>
              <Nav.Link
                href="/"
                className="nav-link-text d-flex align-items-center gap-2"
              >
                Explore
                <IoChevronDownSharp />
              </Nav.Link>
              <Nav.Link
                href="/"
                className="nav-link-text d-flex align-items-center gap-2"
              >
                The Buzz
                <IoChevronDownSharp />
              </Nav.Link>
              <Nav.Link
                href="/"
                className="nav-link-text d-flex align-items-center gap-2"
              >
                Quick links
                <IoChevronDownSharp />
              </Nav.Link>
              <Nav.Link
                href="/"
                className="nav-link-text d-flex align-items-center gap-2"
              >
                Contact Us
                <IoChevronDownSharp />
              </Nav.Link>
            </Nav>
        </Container>
      </Navbar>
    </>
  );
}

export default NavbarSection;
