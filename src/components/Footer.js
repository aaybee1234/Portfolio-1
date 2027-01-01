import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import socialLinks from "./socialLinks";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <Container fluid className="footer" as="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <p className="h3">Designed and Developed by Abubakr Arshad</p>
        </Col>
        <Col md="4" className="footer-copywright">
          <p className="h3">Copyright © {year} Abubakr Arshad</p>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            {socialLinks.map(({ label, href, Icon }) => (
              <li className="social-icons" key={label}>
                <a
                  href={href}
                  style={{ color: "white" }}
                  target="_blank"
                  rel="noopener noreferrer"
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
  );
}

export default Footer;
