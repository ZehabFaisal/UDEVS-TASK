import React from "react";

function Sidebar({ categories, onSelect, activeCategory }) {
  return (
    <aside className="md:w-1/4 bg-green-100 p-5">
      <h2 className="text-xl font-semibold mb-4 text-green-800">
        Categories
      </h2>

      <ul className="space-y-3">
        {
          categories.map((ctg) => (
            <li key={ctg} onClick={() => onSelect(ctg)} className={`p-2 rounded shadow cursor-pointer transition 
                ${
                  activeCategory === ctg
                    ? "bg-green-600 text-white"
                    : "bg-white hover:bg-green-200"
                }`}
            >
              {ctg}
            </li>
          ))
        }
      </ul>
    </aside>
  );
}

export default Sidebar;