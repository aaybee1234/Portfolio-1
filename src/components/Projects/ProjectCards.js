import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub, BsPlayFill } from "react-icons/bs";

function ProjectCards({
  imgPath,
  title,
  description,
  tags,
  ghLink,
  ghLabel = "GitHub",
  demoLink,
  demoLabel = "Demo",
  playLink,
  featured = false,
}) {
  return (
    <Card className={`project-card-view${featured ? " featured" : ""}`}>
      {featured && <span className="featured-badge">Featured</span>}
      <Card.Img variant="top" src={imgPath} alt={`${title} preview`} />
      <Card.Body>
        <Card.Title as="h3">{title}</Card.Title>
        <Card.Text className="justify-text">{description}</Card.Text>

        {tags && tags.length > 0 && (
          <ul className="project-tags" aria-label="Technologies">
            {tags.map((tag) => (
              <li className="project-tag" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="project-card-buttons">
          {playLink && (
            <Button
              variant="primary"
              href={playLink}
              target="_blank"
              rel="noreferrer"
            >
              <BsPlayFill /> &nbsp;Play
            </Button>
          )}
          {ghLink && (
            <Button
              variant="primary"
              href={ghLink}
              target="_blank"
              rel="noreferrer"
            >
              <BsGithub /> &nbsp;{ghLabel}
            </Button>
          )}
          {demoLink && (
            <Button
              variant="primary"
              href={demoLink}
              target="_blank"
              rel="noreferrer"
            >
              <CgWebsite /> &nbsp;{demoLabel}
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
