import "./index.css";
import { Container, Row, Col, Button } from "react-bootstrap";

const CampusSection = () => {
  return (
    <>
     <section className="campus-section">
      <Container>

        <Row className="align-items-start g-4">

          {/* LEFT SECTION */}
          <Col lg={5} md={12}>
            <h1 className="campus-heading">
              A Campus That Inspires
            </h1>

            <img
              src="campus11.jpg"
              alt="campus"
              className="campus-img-left"
            />
          </Col>

          {/* MIDDLE SECTION */}
          <Col lg={3} md={6}>

            <p className="campus-description">
              Set across <span>ten acres</span> of open, green space,
              <span> Rainbow’s eco-friendly</span> campus is designed
              to spark imagination and discovery. From bright,
              collaborative classrooms to modern science and innovation
              labs, every corner inspires curiosity and purposeful
              learning. Surrounded by nature, students thrive in an
              environment that promotes balance, focus, and well-being.
            </p>

            <img
              src="campus2.jpg"
              alt="campus"
              className="campus-img-middle"
            />
          </Col>

          {/* RIGHT SECTION */}
          <Col lg={4} md={6} className="right-section">

            <img
              src="campus3.png"
              alt="campus"
              className="campus-img-right"
            />

            <Button className="view-btn">
              View more
            </Button>

          </Col>

        </Row>

      </Container>
    </section>
    </>
  );
};

export default CampusSection;