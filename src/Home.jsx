import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";

const Home = () => {
  return (
    <Container
      fluid
      className="d-flex align-items-center justify-content-center bg-dark"
      style={{ height: "93vh" }}
    >
      <Row className="text-center">
        <Col>
        <h1 className="text-light mb-5">Welcome to React</h1>
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
            alt="React Logo"
            fluid
            style={{ height: "80vh" }}
          />
          
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
