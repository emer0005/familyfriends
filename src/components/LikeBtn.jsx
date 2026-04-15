import { FaRegStar } from "react-icons/fa";

const LikeBtn = () => {
  return (
    <div className="w-10 h-10 m-2 bg-white/50 text-white rounded-full flex items-center justify-center z-50 col-start-1 row-start-1 justify-self-end self-start cursor-pointer">
      <FaRegStar className="w-7 h-7" />
    </div>
  );
};

export default LikeBtn;
