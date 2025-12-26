import { useNavigate } from "react-router-dom";
import "./Card.css";

export interface Cards {
  titleCard: string;
  img: string;
  route: string;
}

function Card({ titleCard, img, route }: Cards) {
  const navigate = useNavigate();
  const goToContact = (route: string) => {
    navigate(route);
  };

  return (
    <div onClick={() => goToContact(route)} className="card">
      <span className="card-title">{titleCard}</span>
      <hr />
      <img src={img} alt="card-img" className="card-img" />
    </div>
  );
}

export default Card;
