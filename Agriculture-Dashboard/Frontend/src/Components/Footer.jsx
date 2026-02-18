import React from "react";

function Footer({ companyName, year }) {
  return (
    <footer className="bg-green-800 text-white text-center p-4 mt-auto">
        <p className="text-md font-bold"> &copy; {year} {companyName}, Created by Zehab Faisal.
            All Rights Reserved! 
        </p>

        <p className="text-md mt-3 text-center font-light italic">
            This project is created by passing data from one component to the another component with the help
            of props!
        </p>
    </footer>
  );
}

export default Footer;