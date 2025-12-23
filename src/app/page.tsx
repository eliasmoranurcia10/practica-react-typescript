import { RandomFox } from "./components/RandomFox";

export default function Home() {
  
  const randomNumber = getRandomFox();
  return (
    <div>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      <RandomFox image={`https://randomfox.ca/images/${randomNumber}.jpg`} alt="Imagen alterna"/>
    </div>
  );
}


const getRandomFox = (): number => {
  return Math.floor(Math.random() * 123) + 1;
};