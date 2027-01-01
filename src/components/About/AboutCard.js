import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p className="justify-text">
            I'm <span className="purple">Abubakr Arshad</span>, a DevOps
            Engineer based in <span className="purple">Karachi, Pakistan</span>
            , with 3.5 years of experience across DevOps, cloud infrastructure
            and networking.
            <br />
            <br />
            I run and maintain <span className="purple">production AWS</span>{" "}
            infrastructure, build <span className="purple">CI/CD</span>{" "}
            pipelines with Jenkins and Docker, and work with containerised
            workloads on <span className="purple">ECS and Kubernetes</span>,
            using Terraform and Ansible to keep infrastructure as code.
            <br />
            <br />
            On the security side I remediate{" "}
            <span className="purple">cloud security posture</span> findings,
            manage <span className="purple">IAM governance</span> (access
            reviews, least-privilege policies and role clean-up), and I led my
            team's <span className="purple">SOC audit</span> project from
            evidence gathering through to completion.
            <br />
            <br />
            I hold a Bachelor of Engineering in Telecommunication Engineering
            from Dawood University of Engineering and Technology.
            <br />
            <br />
            Apart from work, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Abubakr</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
