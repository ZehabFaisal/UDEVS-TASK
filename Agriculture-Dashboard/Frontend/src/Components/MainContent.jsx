import React from 'react'

function MainContent({crop}) {
  return (
    <main className="md:w-3/4 p-8">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <img src={crop.image} alt={crop.name} 
            className="w-full h-64 object-cover hover:scale-95 cursor-pointer" />

          <div className="p-6">
            <h2 className="text-2xl font-bold text-green-700 mb-4"> {crop.name} </h2>

            <p className="text-gray-700 mb-4"> {crop.description} </p>

            <p className="font-semibold text-green-600"> Growing Season is: {crop.season} </p>
          </div>
      </div>
    </main>
  );
}

export default MainContent;