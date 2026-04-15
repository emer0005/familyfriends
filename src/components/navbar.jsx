import { LuHouse } from "react-icons/lu";
import { FaRegStar } from "react-icons/fa";
import { IoChatbubbleOutline } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";

const Navbar = () => {
  return (
    <div className="flex justify-around sticky bottom-0 left-0 w-full z-50 bg-[#fcfcfd]/95 py-5">
      <LuHouse className="w-12 h-12 text-gray-400 cursor-pointer" />
      <FaRegStar className="w-12 h-12 text-gray-400 cursor-pointer" />
      <IoChatbubbleOutline className="w-12 h-12 text-gray-400 cursor-pointer" />
      <IoPersonOutline className="w-12 h-12 text-gray-400 cursor-pointer" />
    </div>
  );
};

export default Navbar;
