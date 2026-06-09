import React from 'react'
import DestinationCard from './components/DestinationCard'
import './App.css'


//object array eka
const travelDestinations = [

  {
    id: 1,
    title: "Sigiriya",
    location: "Matale", 
    description: "An ancient rock fortress known for its frescoes.",
    category: "Culture"
  },

  {
    id: 2,
    title: "Ella",
    location: "Badulla",
    description: "A beautiful mountain town with stunning views and waterfalls.",
    category: "Mountain"
  },

  {
    id: 3,
    title: "Nilaveli",
    location: "Trincomalee",
    description: "A pristine white sandy beach perfect for relaxing.",
    category: "Beach"
  }

]

export default function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">Secure Travel Lanka 🗺️</h1>
      
      <div className="cards-grid">
        
        {travelDestinations.map((item) => (
          <DestinationCard 
            key={item.id}
            title={item.title}
            location={item.location}
            description={item.description}
            category={item.category}
          />
        ))}
      </div>
    </div>
  )
}
