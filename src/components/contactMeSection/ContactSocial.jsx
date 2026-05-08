import SingleContactSocial from "./SingleContactSocial";
import { FaLinkedinIn } from "react-icons/fa";
import { FiGithub } from "react-icons/fi";

const ContactSocial = () => {
  return (
    <div className="flex gap-4">
      <SingleContactSocial link="https://www.linkedin.com/in/sumit-kumar-2a3479204" Icon={FaLinkedinIn} />
      <SingleContactSocial link="https://github.com/codebysumit-19" Icon={FiGithub} />
    </div>
  );
};

export default ContactSocial;