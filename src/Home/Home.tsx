import { useState } from "react";
import "./Home.css";
import Card, { Cards } from "./Components/Card/Card";

const CARDS_DATA: Cards[] = [
  {
    img: "./public/images/cartas/card-back.webp",
    titleCard: "Descripción",
    route: "description",
  },
  {
    img: "./public/images/cartas/card-back.webp",
    titleCard: "Tirada",
    route: "Combination",
  },
  {
    img: "./public/images/cartas/card-back.webp",
    titleCard: "Historia",
    route: "History",
  },
  {
    img: "./public/images/cartas/card-back.webp",
    titleCard: "augurios",
    route: "auguries",
  },
];

function Home() {
  const [count, setCount] = useState(0);

  return (
    <main className="home">

      <header>
        <h1>Instructivo</h1>
        <p>¿sobre que quieres aprender?</p>
      </header>

      <article className="home-content-cards">
        {CARDS_DATA.map((data) => (
          <Card titleCard={data.titleCard} img={data.img} route={data.route} />
        ))}
      </article>
      <body>
        <p>ssssss</p>
      </body>
    </main>

  );
}

export default Home;
