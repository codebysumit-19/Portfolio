import { HiOutlineMail } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import SingleInfo from "./SingleInfo";

const ContactInfo = () => {
  return (
    <div className="flex flex-col gap-4">
      <SingleInfo text="sk19jaiswal@gmail.com" Image={HiOutlineMail} />
      <SingleInfo text="+91 7561986303" Image={FiPhone} />
      <SingleInfo text="Bangalore, Karnataka, India" Image={IoLocationOutline} />
    </div>
  );
};

export default ContactInfo;