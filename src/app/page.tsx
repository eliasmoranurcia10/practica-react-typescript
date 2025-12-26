'use client'
import { useState, useEffect, MouseEventHandler } from "react";
import { LazyImage } from "./components/RandomFox";

const getRandomFox = (): number => {
  return Math.floor(Math.random() * 123) + 1;
};

const generateId = () => Math.random().toString(36).substring(2, 9);

type ImageItem = {
  id: string, 
  url: string
};

export default function Home() {

  const [images, setImages] = useState<Array<ImageItem>>([]);

  /* 
  useEffect(() => {
    setImages([
      { id: `${generateId()}`, url: `https://randomfox.ca/images/${getRandomFox()}.jpg` },
      { id: `${generateId()}`, url: `https://randomfox.ca/images/${getRandomFox()}.jpg` },
      { id: `${generateId()}`, url: `https://randomfox.ca/images/${getRandomFox()}.jpg` },
      { id: `${generateId()}`, url: `https://randomfox.ca/images/${getRandomFox()}.jpg` }
    ]);
  }, []); 
  */

  const addNewFox: MouseEventHandler<HTMLButtonElement> = (event) => {

    const newImageItem: ImageItem = { 
      id: `${generateId()}`, 
      url: `https://randomfox.ca/images/${getRandomFox()}.jpg` 
    };

    setImages([...images, newImageItem]);

  }
  
  return (
    <div>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      <button onClick={addNewFox}>Agregar nuevo Zorro</button>
      {
        images.map(({id, url})=> (
          <div key={id} className="p-4">
            <LazyImage 
              src={url} 
              width={320} 
              height="auto"
              title="Random Fox"
              className="rounded bg-gray-300" 
            />
          </div>
        ))
      }
    </div>
  );
}


