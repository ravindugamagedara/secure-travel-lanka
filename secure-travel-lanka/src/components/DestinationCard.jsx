import React, { useState } from "react";
import "./DestinationCard.css";

function DestinationCard(props) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="card-container">
      <img src={props.image} alt={props.title} />

      <span className="card-tag">{props.category}</span>

      <button
        className={`like-btn ${isLiked ? "liked" : ""}`}
        onClick={() => setIsLiked(!isLiked)}
      >
        {isLiked ? "❤️" : "🤍"}
      </button>

      <h3 className="card-title">{props.title}</h3>

      <p className="card-location">📍 {props.location}</p>

      <p className="card-description">{props.description}</p>

      <button className="card-btn">Explore More</button>
    </div>
  );
}

export default DestinationCard;
