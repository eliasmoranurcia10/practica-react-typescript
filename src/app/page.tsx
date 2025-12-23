'use client'
import { useState, useEffect } from "react";
import { RandomFox } from "./components/RandomFox";

const getRandomFox = (): number => {
  return Math.floor(Math.random() * 123) + 1;
};

export default function Home() {

  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    setImages([
      `https://randomfox.ca/images/${getRandomFox()}.jpg`,
      `https://randomfox.ca/images/${getRandomFox()}.jpg`,
      `https://randomfox.ca/images/${getRandomFox()}.jpg`,
      `https://randomfox.ca/images/${getRandomFox()}.jpg`
    ]);
  }, []);
  
  return (
    <div>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      {
        images.map((image, index)=> (
          <div key={index} className="p-4">
            <RandomFox image={image} />
          </div>
        ))
      }
    </div>
  );
}


