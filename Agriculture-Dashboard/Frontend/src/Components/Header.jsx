import React from 'react';

function Header({ title, tagline }) {
  return (
    <header className="bg-green-600 text-white py-6 px-4 shadow-md">
      <div className="container mx-auto text-center">
        <h1 className="text-3xl font-bold mb-2"> {title} </h1>
        <p className="text-lg"> {tagline} </p>
      </div>
    </header>
  );
}

export default Header;