import React from 'react';
import { useParams, Link } from 'react-router-dom';


import SigiriyaImg from "../assets/Sigiriya.png";
import EllaImg from "../assets/Ella.png";
import NilaveliImg from "../assets/Nilaveli.png";


const travelDestinations = [
  { id: 1, title: "Sigiriya", location: "Matale", description: "An ancient rock fortress known for its frescoes.", category: "Culture", image: SigiriyaImg },
  { id: 2, title: "Ella", location: "Badulla", description: "A town with stunning views and waterfalls.", category: "Mountain", image: EllaImg },
  { id: 3, title: "Nilaveli", location: "Trincomalee", description: "A pristine white sandy beach perfect for relaxing.", category: "Beach", image: NilaveliImg },
  { id: 4, title: "Sigiriya", location: "Matale", description: "An ancient rock fortress known for its frescoes.", category: "Culture", image: SigiriyaImg },
  { id: 5, title: "Ella", location: "Badulla", description: "A town with stunning views and waterfalls.", category: "Mountain", image: EllaImg },
  { id: 6, title: "Nilaveli", location: "Trincomalee", description: "A pristine white sandy beach perfect for relaxing.", category: "Beach", image: NilaveliImg }
];

export default function DestinationDetails() {
  const { id } = useParams();

  // 💡 URL එකෙන් එන ID එකට ගැලපෙන object එක array එකෙන් හොයාගන්නවා (id එක string එකක් නිසා Number කරලා සසඳනවා)
  const destination = travelDestinations.find(item => item.id === Number(id));

  // හදිසියේවත් ID එක වැරදිලා දත්ත හමුනොවුණොත් පෙන්වන්න:
  if (!destination) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Destination Not Found!</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', fontFamily: 'Arial' }}>
      
      {/* 🔙 ආපහු යන්න බටන් එක */}
      <Link to="/" style={{ textDecoration: 'none', color: '#05a8aa', fontWeight: 'bold' }}>
        ← Back to Home
      </Link>

      <h1 style={{ marginTop: '20px', color: '#222' }}>{destination.title}</h1>
      <p style={{ color: '#666', fontSize: '16px' }}>📍 {destination.location} | <span style={{ background: '#e3f2fd', color: '#0d47a1', padding: '3px 8px', borderRadius: '10px', fontSize: '12px', fontWeight: 'bold' }}>{destination.category}</span></p>
      
      {/* 🖼️ ලොකුවට පේන පින්තූරය */}
      <img 
        src={destination.image} 
        alt={destination.title} 
        style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '12px', marginTop: '15px' }} 
      />

      {/* 📖 විස්තරය */}
      <h3 style={{ marginTop: '30px', color: '#333' }}>About this place</h3>
      <p style={{ color: '#444', lineHeight: '1.6', fontSize: '18px' }}>
        {destination.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>

    </div>
  );
}