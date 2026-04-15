import Card from "./Card";

const CardContainer = () => {
  return (
    <section className="columns-2 gap-8 px-8">
      <FetchBreed />
    </section>
  );
};

const FetchBreed = async () => {
  "use server";
  const response = await fetch("https://api.thedogapi.com/v1/breeds", {
    headers: {
      "x-api-key": process.env.API_KEY,
    },
  });
  const breeds = await response.json();

  return breeds.map((breed) => {
    return <Card key={breed.id} breedName={breed.name} origin={breed.origin} imgUrl={breed.image.url} />;
  });
};

export default CardContainer;
