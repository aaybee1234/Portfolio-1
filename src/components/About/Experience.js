import React from "react";

// Roles and responsibilities as listed on the CV. Keep this free of
// employer-internal details (client names, internal systems, figures).
const experience = [
  {
    role: "DevOps Engineer",
    company: "Contour Software",
    period: "08/2023 – Present",
    points: [
      "Led the Ops team's SOC audit project: gathered evidence, coordinated with stakeholders and completed it before the deadline.",
      "Remediate cloud security posture management (CSPM) findings on a production AWS account, prioritising them by risk and operational impact.",
      "Manage IAM governance: access reviews, least-privilege policies and role clean-up.",
      "Own the SSL/TLS certificate lifecycle: purchase, DNS validation in Route 53 and renewal.",
      "Contributed to migrating applications to Dockerized microservices on AWS ECS.",
      "Maintain and monitor AWS infrastructure and production systems, including Amazon Redshift workloads.",
      "Handle incident response, production troubleshooting, deployments and post-deployment monitoring.",
      "Build and maintain CI/CD pipelines with Jenkins and Docker; automate AWS Systems Manager (SSM) and monitoring workflows.",
      "Administer Windows and Linux servers, IIS, databases and domains.",
    ],
  },
  {
    role: "Trainee DevOps Engineer",
    company: "Contour Software",
    period: "06/2023 – 08/2023",
    points: [
      "Provisioned cloud infrastructure with Terraform, Ansible and Chef.",
      "Containerised applications with Docker and AWS ECS; worked with Minikube.",
      "Built deployment workflows with AWS Developer Tools, Azure DevOps and Jenkins.",
    ],
  },
  {
    role: "ICT Network Engineer",
    company: "DIGIT-IT",
    period: "06/2021 – 12/2022",
    points: [
      "Managed computer networks and servers, and handled troubleshooting.",
      "Built an internal datacenter for SME use.",
      "Set up and maintained Windows and Linux infrastructure.",
      "Provided Tier 2 support and network monitoring for users and clients.",
    ],
  },
  {
    role: "ICT Network Engineer (part-time)",
    company: "Dawood Super Mart",
    period: "08/2019 – 06/2021",
    points: [
      "Managed network infrastructure and POS system connectivity.",
      "Installed and maintained Windows-based systems for business operations.",
      "Resolved hardware and software issues to keep store operations running.",
    ],
  },
];

function Experience() {
  return (
    <ol className="experience list-unstyled">
      {experience.map((job) => (
        <li className="experience-item" key={`${job.role}-${job.period}`}>
          <h3 className="experience-role">{job.role}</h3>
          <p className="experience-meta">
            <span className="purple">{job.company}</span> · {job.period}
          </p>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export default Experience;
