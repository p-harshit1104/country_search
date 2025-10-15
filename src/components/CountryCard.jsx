import React from "react";

const CountryCard = ({ country }) => {
  return (
    <div className="bg-white bg-opacity-90 shadow-lg rounded-xl p-5 cursor-pointer hover:scale-105 transform transition duration-300 hover:shadow-2xl border border-gray-200">
      <img
        src={country.flag}
        className="w-full h-36 object-cover rounded-lg mb-4"
        alt={`Flag of ${country.name}`}
      />
      <h3 className="text-xl font-bold text-gray-800 mb-2">{country.name}</h3>
      <p className="text-gray-600"><strong>Capital:</strong> {country.capital || "N/A"}</p>
      <p className="text-gray-600"><strong>Region:</strong> {country.region}</p>
      <p className="text-gray-600"><strong>Population:</strong> {country.population.toLocaleString()}</p>
    </div>
  );
};

export default CountryCard;
