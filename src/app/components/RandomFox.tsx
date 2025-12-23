import type { JSX } from "react"

/* 
const RandomFoxCero = () => {
    return <img />
} 
*/

// generate a random function between 1 and 123

const getRandomFox = (): number => {
    return Math.floor(Math.random() * 123) + 1;
}

export const RandomFox = (): JSX.Element => {
    const randomNumber = getRandomFox();
    const image: string = `https://randomfox.ca/images/${randomNumber}.jpg`;
    return <img width={320} height="auto" src={image} className="rounded-border" />
}

/* 
const RandomFoxDos: FunctionComponent = () => {
    return <img />
}

const RandomFoxTres: FC = () => {
    return <img />
} 
*/

