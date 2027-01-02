import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import oncall from "../../Assets/Projects/oncall-simulator.svg";
import weather from "../../Assets/Projects/weather-app.svg";
import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Projects/codeEditor.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

const projects = [
  {
    imgPath: oncall,
    title: "On-Call Simulator",
    description:
      "An interactive incident-response game built from real DevOps and cloud scenarios: leaked keys, crash-looping pods, expiring certificates and more.",
    tags: ["JavaScript", "HTML/CSS", "Incident Response", "DevOps", "AWS"],
    // Served as a static file from public/, outside the React build.
    playLink: "/projects/oncall-simulator/",
    ghLink:
      "https://github.com/aaybee1234/Portfolio-1/blob/master/public/projects/oncall-simulator/index.html",
    ghLabel: "Code",
    featured: true,
  },
  {
    imgPath: weather,
    title: "Weather API with CI/CD",
    description:
      "A Flask weather API packaged with Docker, with a GitHub Actions pipeline that lints the code, builds the image and pushes it to Docker Hub on every push to main.",
    tags: ["Python", "Flask", "Docker", "GitHub Actions", "CI/CD"],
    ghLink: "https://github.com/aaybee1234/Weather-app",
  },
  {
    imgPath: emotion,
    title: "Driver Drowsiness Detection",
    description:
      "Real Time Driver Drowsiness Detection using Facial Recognition Machine Learning Model And Raspberry Pi",
    ghLink: "https://github.com/aaybee1234/Detection-System-main.git",
  },
  {
    imgPath: bitsOfCode,
    title: "8xm Mobile App",
    description:
      "Initiated Mobile App project For 8xm Music Channel Using React Native and Aws Amplify Based on Monthly Subscription Model",
    demoLink:
      "https://www.figma.com/proto/kbclT9UPyPreL4uRUtEqAK/mobileapp?node-id=0-1",
  },
  {
    imgPath: editor,
    title: "Aws Serverless Airline Booking Application",
    description:
      "Deployed Application on Aws using microservices and Lambda Function During Aws Cloud Bootcamp",
    ghLink: "https://github.com/aaybee1234/aws-serverless-airline-booking.git",
  },
];

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {projects.map((project) => (
            <Col md={6} lg={4} className="project-card" key={project.title}>
              <ProjectCard {...project} />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
