import {
  AiFillGithub,
  AiOutlineTwitter,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

// Single source for the social links used on the home page and in the footer.
const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/aaybee1234",
    Icon: AiFillGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abubakr-arshad1998",
    Icon: FaLinkedinIn,
  },
  {
    label: "Twitter",
    href: "https://twitter.com/AbubakrArshad2",
    Icon: AiOutlineTwitter,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/abubakr_here/",
    Icon: AiFillInstagram,
  },
];

export default socialLinks;
