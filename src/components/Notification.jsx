import { FiBell } from "react-icons/fi";

const Notification = () => {
  return (
    <div className="relative inline-block cursor-pointer">
      <FiBell className="w-10 h-10 text-gray-700" />
      <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-300 ring-5 ring-white"></span>
    </div>
  );
};

export default Notification;
