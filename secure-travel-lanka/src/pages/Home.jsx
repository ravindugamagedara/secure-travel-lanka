import React, { useState } from "react";
import DestinationCard from "../components/DestinationCard"; // 👈 තිත් දෙකයි
import "../App.css"; // 👈 මෙතනටත් තිත් දෙකක් (../) වැටුණා!

// 👈 පින්තූර 3ටම තිත් දෙකක් (../) මෙන්න මේ විදිහට වැටුණා:
import SigiriyaImg from "../assets/Sigiriya.png";
import EllaImg from "../assets/Ella.png";
import NilaveliImg from "../assets/Nilaveli.png";

//object array eka

const travelDestinations = [
  {
    id: 1,
    title: "Sigiriya",
    location: "Matale",
    description: "An ancient rock fortress known for its frescoes.",
    category: "Culture",
    image: SigiriyaImg,
  },

  {
    id: 2,
    title: "Ella",
    location: "Badulla",
    description: "A town with stunning views and waterfalls.",
    category: "Mountain",
    image: EllaImg,
  },

  {
    id: 3,
    title: "Nilaveli",
    location: "Trincomalee",
    description: "A pristine white sandy beach perfect for relaxing.",
    category: "Beach",
    image: NilaveliImg,
  },

  {
    id: 4,
    title: "Sigiriya",
    location: "Matale",
    description: "An ancient rock fortress known for its frescoes.",
    category: "Culture",
    image: SigiriyaImg,
  },

  {
    id: 5,
    title: "Ella",
    location: "Badulla",
    description: "A town with stunning views and waterfalls.",
    category: "Mountain",
    image: EllaImg,
  },

  {
    id: 6,
    title: "Nilaveli",
    location: "Trincomalee",
    description: "A pristine white sandy beach perfect for relaxing.",
    category: "Beach",
    image: NilaveliImg,
  },

  {
    id: 7,
    title: "Sigiriya",
    location: "Matale",
    description: "An ancient rock fortress known for its frescoes.",
    category: "Culture",
    image: SigiriyaImg,
  },

  {
    id: 8,
    title: "Ella",
    location: "Badulla",
    description: "A town with stunning views and waterfalls.",
    category: "Mountain",
    image: EllaImg,
  },

  {
    id: 9,
    title: "Nilaveli",
    location: "Trincomalee",
    description: "A pristine white sandy beach perfect for relaxing.",
    category: "Beach",
    image: NilaveliImg,
  },

  {
    id: 10,
    title: "Sigiriya",
    location: "Matale",
    description: "An ancient rock fortress known for its frescoes.",
    category: "Culture",
    image: SigiriyaImg,
  },

  {
    id: 11,
    title: "Ella",
    location: "Badulla",
    description: "A town with stunning views and waterfalls.",
    category: "Mountain",
    image: EllaImg,
  },

  {
    id: 12,
    title: "Nilaveli",
    location: "Trincomalee",
    description: "A pristine white sandy beach perfect for relaxing.",
    category: "Beach",
    image: NilaveliImg,
  },

  {
    id: 13,
    title: "Sigiriya",
    location: "Matale",
    description: "An ancient rock fortress known for its frescoes.",
    category: "Culture",
    image: SigiriyaImg,
  },

  {
    id: 14,
    title: "Ella",
    location: "Badulla",
    description: "A town with stunning views and waterfalls.",
    category: "Mountain",
    image: EllaImg,
  },

  {
    id: 15,
    title: "Nilaveli",
    location: "Trincomalee",
    description: "A pristine white sandy beach perfect for relaxing.",
    category: "Beach",
    image: NilaveliImg,
  },
];

export default function Home() {
  const [searchQuery, setsearchQuery] = useState("");
  const [selectedCategory, setselectedCategory] = useState("All");

  const filteredDestinations = travelDestinations.filter((item) => {
    //filter eka use karala array eka wenas karanna puluwan loop wena sarayak gane

    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app-container">
      <h1 className="app-title">Secure Travel Lanka 🗺️</h1>

      <input
        type="text"
        placeholder="Search Your Destination"
        className="search-bar"
        value={searchQuery}
        onChange={(e) => setsearchQuery(e.target.value)}
      />

      <div className="filter-container">
        <button
          className="filter-btn"
          onClick={() => setselectedCategory("All")}
        >
          All
        </button>
        <button
          className="filter-btn"
          onClick={() => setselectedCategory("Beach")}
        >
          Beach
        </button>
        <button
          className="filter-btn"
          onClick={() => setselectedCategory("Mountain")}
        >
          Mountain
        </button>
        <button
          className="filter-btn"
          onClick={() => setselectedCategory("Culture")}
        >
          Culture
        </button>
      </div>

      <div className="cards-grid">
        {filteredDestinations.map(
          //map eka use karala array eka wenas karanna puluwan loop wena sarayak gane
          (item) => (
            <DestinationCard
              key={item.id}
              id={item.id}
              title={item.title}
              location={item.location}
              description={item.description}
              category={item.category}
              image={item.image}
            />
          ),
        )}
      </div>
    </div>
  );
}
