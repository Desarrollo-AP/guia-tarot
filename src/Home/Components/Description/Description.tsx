import { useNavigate } from "react-router-dom";
import CardDetail, { CardDetailProps } from "../CardDetail/CardDetail";

const CARDS_DATA: CardDetailProps[] = [
  {
    img: "./public/images/cartas/Carta0.webp",
    titleCard: "titulo de la carta",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur consequatur, quod exercitationem odit laudantium ut delectus! Accusantium, excepturi autem! Assumenda architecto aut nesciunt dolorum, esse consequuntur rem eligendi minima consectetur?",
  },
  {
    img: "./public/images/cartas/Carta1.webp",
    titleCard: "titulo de la carta",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur consequatur, quod exercitationem odit laudantium ut delectus! Accusantium, excepturi autem! Assumenda architecto aut nesciunt dolorum, esse consequuntur rem eligendi minima consectetur?",
  },

  {
    img: "./public/images/cartas/Carta2.webp",
    titleCard: "titulo de la carta",
    description: "text descricion de carta",
  },
  {
    img: "./public/images/cartas/Carta3.webp",
    titleCard: "titulo de la carta",
    description:
      "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur consequatur, quod exercitationem odit laudantium ut delectus! Accusantium, excepturi autem! Assumenda architecto aut nesciunt dolorum, esse consequuntur rem eligendi minima consectetur?",
  },
];
const Description = () => {
  const navigate = useNavigate();
  const goToContact = () => {
    navigate("/");
  };
  return (
    <div>
      <article className="home-content-cards">
        {CARDS_DATA.map((data) => (
          <CardDetail
            titleCard={data.titleCard}
            img={data.img}
            description={data.description}
          />
        ))}
      </article>
      <button type="button" onClick={goToContact}>
        Volver
      </button>
    </div>
  );
};

export default Description;
