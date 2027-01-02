import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AiOutlineFundProjectionScreen } from "react-icons/ai";
import { BsPlayFill } from "react-icons/bs";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <p style={{ paddingBottom: 15 }} className="h1 heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-label="waving hand">
                  👋🏻
                </span>
              </p>

              <h1 className="heading-name">
                I'M
                <strong className="main-name"> Abubakr Arshad</strong>
              </h1>

              <div className="home-type">
                <Type />
              </div>

              <p className="home-tagline">
                I keep production cloud infrastructure on AWS reliable,
                automated and secure.
              </p>
              <div className="home-cta">
                <Button as={Link} to="/project" variant="primary">
                  <AiOutlineFundProjectionScreen /> &nbsp;View projects
                </Button>
                <Button
                  variant="primary"
                  className="btn-outline-purple"
                  href="/projects/oncall-simulator/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <BsPlayFill /> &nbsp;Play On-Call Simulator
                </Button>
              </div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20 }}>
              <img
                src={homeLogo}
                alt=""
                className="img-fluid"
                style={{ maxHeight: "450px" }}
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
