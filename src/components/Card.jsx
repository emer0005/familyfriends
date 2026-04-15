import LikeBtn from "./LikeBtn";
import Image from "next/image";

const Card = ({ breedName, origin, imgUrl }) => {
  return (
    <article className="rounded-2xl bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] mb-8 break-inside-avoid">
      <div className="grid">
        <Image src={imgUrl} alt="Picture of the author" className="col-start-1 row-start-1 rounded-2xl h-60 object-cover object-top" width={500} height={500} />
        <LikeBtn />
      </div>
      <div className="p-8">
        <h1 className="font-semibold text-2xl mb-2">{breedName}</h1>
        <p className="text-gray-400 text-2xl">{origin}</p>
      </div>
    </article>
  );
};

export default Card;
