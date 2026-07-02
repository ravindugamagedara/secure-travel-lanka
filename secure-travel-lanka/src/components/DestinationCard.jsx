import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 
import './DestinationCard.css'; 

export default function DestinationCard(props) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="card-container">
      <img src={props.image} alt={props.title} className="card-image" />
      
      <div className="card-content">
        <div className="card-header">
          <span className="card-tag">{props.category}</span>
          <button 
            className={`like-btn ${isLiked ? 'liked' : ''}`} 
            onClick={() => setIsLiked(!isLiked)}
          >
            {isLiked ? '❤️' : '🤍'}
          </button>
        </div>

        <h3 className="card-title">{props.title}</h3>
        <p className="card-location">📍 {props.location}</p>
        <p className="card-description">{props.description}</p>

        {/* 👈 2. මෙන්න මෙතනට විස්තර බලන්න යන බටන් එක දාන්න */}
        <Link to={`/destination/${props.id}`} className="view-details-btn">
          View Details →
        </Link>
      </div>
    </div>
  );
}