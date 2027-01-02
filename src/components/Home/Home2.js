import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import myImg from "../../Assets/abubakr-avatar.svg";
import Tilt from "react-parallax-tilt";
import socialLinks from "../socialLinks";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h2 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h2>
            <div className="home-about-body">
              <p>
                I'm Abubakr Arshad, a{" "}
                <b className="purple">DevOps Engineer</b> with 3.5 years of
                experience running production cloud infrastructure on{" "}
                <b className="purple">AWS</b>.
              </p>
              <p>
                My day-to-day covers{" "}
                <b className="purple">
                  CI/CD pipelines with Jenkins and Docker
                </b>
                , containerised workloads on{" "}
                <b className="purple">ECS and Kubernetes</b>, and{" "}
                <b className="purple">infrastructure as code with Terraform</b>{" "}
                and Ansible, plus incident response and keeping production
                systems healthy.
              </p>
              <p>
                I also work on the security side of operations:{" "}
                <b className="purple">cloud security posture</b> remediation,{" "}
                <b className="purple">IAM governance</b> and least-privilege
                access, SSL/TLS certificate management, and I led my team's{" "}
                <b className="purple">SOC audit</b> project.
              </p>
              <p>
                Curious how on-call feels? Try the{" "}
                <Link to="/project" className="purple">
                  On-Call Simulator
                </Link>
                , a small incident-response game I built.
              </p>
            </div>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img
                src={myImg}
                className="img-fluid avatar-img"
                alt="Illustrated avatar of Abubakr Arshad waving, in a hoodie with a laptop and server rack"
              />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h2 className="h1">FIND ME ON</h2>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              {socialLinks.map(({ label, href, Icon }) => (
                <li className="social-icons" key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-colour home-social-icons"
                    aria-label={label}
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
