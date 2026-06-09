import React from 'react';
import './DestinationCard.css'; 

function DestinationCard(props) {
  return (

    <div className="card-container">
      
      
      <span className = "card-tag">

        {props.category}
    
      </span>

      
      <h3 className="card-title">

        {props.title}
        
      </h3>

      
      <p className="card-location">

        📍 {props.location} 
      </p>

      
      <p className="card-description">

        {props.description}
    
      </p>
      
      
      <button className="card-btn">
        Explore More
      </button>
      
    </div>
  );
}

export default DestinationCard;