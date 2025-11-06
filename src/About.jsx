import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const About = () => {
  return (
    <div style={{ backgroundColor: "#f8fdff", paddingBottom: "60px" }}>
      <Container className="py-5">

        <div className="text-center mb-5">
          <h2>About React</h2>
          <p className="text-muted">
            A JavaScript library for building user interfaces, created by Facebook and maintained by Meta and a vibrant open-source community.
          </p>
        </div>

     
        <Row className="align-items-center mb-5">
          <Col md={6} className="d-flex justify-content-center mb-3 mb-md-0">
            <img
              src="https://miro.medium.com/v2/resize:fit:1400/0*y6IcBe5J1AdALzXw.png"
              alt="React Story"
              className="img-fluid rounded shadow"
              style={{ maxWidth: "90%", borderRadius: "10px" }}
            />
          </Col>
          <Col md={6}>
            <h4>The Story of React</h4>
            <p className="text-muted">
              React was created by Jordan Walke, a software engineer at Facebook, in 2011.
              It was first deployed on Facebook’s News Feed and later on Instagram in 2012.
              React was open-sourced at JSConf US in May 2013.
            </p>
            <p className="text-muted">
              Since its inception, React has revolutionized how developers build web applications.
              Its component-based architecture and virtual DOM made UI development more efficient and maintainable.
            </p>
            <p className="text-muted">
              Today, React powers some of the world’s most popular applications including Facebook,
              Instagram, Netflix, Airbnb, and millions of other websites.
            </p>
          </Col>
        </Row>

      
        <div className="text-center mb-4">
          <h4>Trusted by Industry Leaders</h4>
          <p className="text-muted">
            React powers some of the world’s most popular applications
          </p>
        </div>

    
        <Row className="g-3 justify-content-center">
          {[
            "Facebook",
            "Instagram",
            "Netflix",
            "Airbnb",
            "WhatsApp",
            "Dropbox",
            "Tesla",
            "Discord",
          ].map((brand, index) => (
            <Col key={index} xs={6} md={3}>
              <Card className="shadow-sm border-0 text-center py-3">
                <Card.Body>
                  <strong>{brand}</strong>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default About;
