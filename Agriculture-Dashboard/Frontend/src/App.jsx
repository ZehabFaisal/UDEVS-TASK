import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./Components/MainContent";
import wheatImg from "./assets/Wheat_img.jpg";
import riceImg from "./assets/Rice_img.jpg";
import cornImg from "./assets/Corn_img.jpg";
import organicImg from "./assets/Organic_img.jpg";
import Footer from "./Components/Footer";

function App() {
  const title = "Green Fields";
  const tagline = "From soil to soul, farming nourishes us all";
  const categories = ["Wheat", "Rice", "Corn", "Organic Farming"];
  const cropsData = {
    Wheat: {
      name: "Wheat",
      description:
        "Wheat is a major cereal crop grown during the Rabi season. It requires cool weather and well-drained fertile soil.",
      season: "Rabi Season (Winter)",
      image: wheatImg,
    },
    Rice: {
      name: "Rice",
      description:
        "Rice is a staple food crop grown mainly in the Kharif season. It requires high rainfall and flooded fields.",
      season: "Kharif Season (Rainy)",
      image: riceImg,
    },
    Corn: {
      name: "Corn",
      description:
        "Corn is grown in warm weather and is used for food, fodder, and industrial products.",
      season: "Summer / Kharif",
      image: cornImg,
    },
    "Organic Farming": {
      name: "Organic Farming",
      description:
        "Organic farming avoids synthetic fertilizers and pesticides. It promotes sustainable and eco-friendly agriculture practices.",
      season: "All Seasons (Depends on crop)",
      image: organicImg,
    },
  };

  const [Crop, set_Crops] = useState("Wheat");

  return (
    <div className="min-h-screen bg-green-50">
      <Header title={title} tagline={tagline} />
      <div className="flex flex-col md:flex-row">
        <Sidebar categories={categories} onSelect={set_Crops} activeCategory={Crop} />
        <MainContent crop={cropsData[Crop]} />
      </div>
      <Footer companyName="Green Fields" year={new Date().getFullYear()} />
    </div>
  );
}
export default App;