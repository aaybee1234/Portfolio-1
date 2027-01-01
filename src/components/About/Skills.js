import React from "react";
import {
  SiAmazonaws,
  SiOracle,
  SiKubernetes,
  SiTerraform,
  SiAnsible,
  SiChef,
  SiDocker,
  SiJenkins,
  SiGitlab,
  SiAzuredevops,
  SiGit,
  SiPrometheus,
  SiGrafana,
  SiElastic,
  SiPython,
  SiGnubash,
  SiMicrosoftsqlserver,
  SiJavascript,
  SiHtml5,
  SiPhp,
  SiLinux,
} from "react-icons/si";

// Skills as grouped on the CV. `Icon` is optional; chips without one are text only.
const skillGroups = [
  {
    title: "Cloud",
    skills: [
      { name: "AWS", Icon: SiAmazonaws },
      { name: "EC2, S3, RDS, ELB, EBS" },
      { name: "Lambda & API Gateway" },
      { name: "ECS & EKS" },
      { name: "Route 53" },
      { name: "Redshift" },
      { name: "Oracle Cloud Infrastructure", Icon: SiOracle },
      { name: "Linux & Windows Server", Icon: SiLinux },
    ],
  },
  {
    title: "DevOps & Automation",
    skills: [
      { name: "Terraform", Icon: SiTerraform },
      { name: "Ansible", Icon: SiAnsible },
      { name: "Chef", Icon: SiChef },
      { name: "Docker", Icon: SiDocker },
      { name: "Kubernetes", Icon: SiKubernetes },
      { name: "Jenkins", Icon: SiJenkins },
      { name: "GitLab CI", Icon: SiGitlab },
      { name: "AWS Developer Tools" },
      { name: "Azure DevOps", Icon: SiAzuredevops },
      { name: "AWS Systems Manager" },
      { name: "Git", Icon: SiGit },
    ],
  },
  {
    title: "Monitoring",
    skills: [
      { name: "CloudWatch" },
      { name: "Prometheus", Icon: SiPrometheus },
      { name: "Grafana", Icon: SiGrafana },
      { name: "ELK Stack / Kibana", Icon: SiElastic },
      { name: "Nagios" },
    ],
  },
  {
    title: "Security & Compliance",
    skills: [
      { name: "IAM governance" },
      { name: "SOC audit" },
      { name: "Cloud security posture (CSPM)" },
      { name: "SSL/TLS certificate management" },
    ],
  },
  {
    title: "Programming",
    skills: [
      { name: "Python", Icon: SiPython },
      { name: "Bash", Icon: SiGnubash },
      { name: "SQL", Icon: SiMicrosoftsqlserver },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "HTML & CSS", Icon: SiHtml5 },
      { name: "PHP", Icon: SiPhp },
    ],
  },
];

function Skills() {
  return (
    <div className="skills">
      {skillGroups.map((group) => (
        <section className="skill-group" key={group.title}>
          <h2 className="purple">{group.title}</h2>
          <ul className="chip-list">
            {group.skills.map(({ name, Icon }) => (
              <li className="chip" key={name}>
                {Icon && <Icon aria-hidden="true" focusable="false" />}
                {name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default Skills;
