import { Cards } from "../Card/Card";
import "./CardDetail.css";

export interface CardDetailProps extends Omit<Cards, "route"> {
  description: string;
}

const CardDetail = ({ titleCard, img, description }: CardDetailProps) => {
  return (
    <div className="card-det">
      <p className="card-det-title">{titleCard}</p>
      <img src={img} className="card-det-img" />
      <p className="card-det-text">{description}</p>
    </div>
  );
};

export default CardDetail;
