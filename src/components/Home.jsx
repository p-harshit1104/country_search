import { useEffect, useState } from "react";
import CountryCard from "../components/CountryCard";

const Home = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);

  useEffect(() => {
    fetch("https://codejudge-question-artifacts-dev.s3.amazonaws.com/q-1709/data.json")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSearchChange = (e) => setSearch(e.target.value);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (search.trim() === "") return;
    setRecentSearches(prev => {
      const updated = [search, ...prev.filter(item => item.toLowerCase() !== search.toLowerCase())];
      return updated.slice(0, 5); // Keep last 5 searches
    });
  };

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 text-center px-4 py-10">

    <div className="container mx-auto text-center mt-5 px-4">
      <h1 className="text-3xl font-bold mb-4">Country Details</h1>

      {/* Search Form */}
      <form onSubmit={handleSearchSubmit} className="mb-4 max-w-md mx-auto">
        <input
          type="text"
          className="w-full p-2 border rounded mb-2 bg-yellow-50"
          placeholder="Enter Country Name"
          value={search}
          onChange={handleSearchChange}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Search
        </button>
      </form>

      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <div className="mb-4 max-w-md mx-auto text-left">
          <h5 className="font-semibold mb-1">Recent Searches:</h5>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((item, index) => (
              <span
                key={index}
                onClick={() => setSearch(item)}
                className="cursor-pointer bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {loading ? (
        <h4>Loading...</h4>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country, index) => (
              <div key={index} onClick={() => setSelectedCountry(country)}>
                <CountryCard country={country} />
              </div>
            ))
          ) : (
            <h5>No country found!</h5>
          )}
        </div>
      )}

      {/* Modal */}
      {selectedCountry && (
  <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 animate-fadeIn">
    <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto transform transition duration-300 scale-95 hover:scale-100">
      
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-t-2xl p-6 text-white flex justify-between items-center">
        <h2 className="text-3xl font-bold">{selectedCountry.name}</h2>
        <button
          className="text-2xl font-bold hover:text-gray-200"
          onClick={() => setSelectedCountry(null)}
        >
          ×
        </button>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col md:flex-row gap-6">
        {/* Flag */}
        <div className="md:w-1/3 flex justify-center items-start">
          <img
            src={selectedCountry.flag}
            alt={selectedCountry.name}
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="md:w-2/3 text-gray-700 space-y-3">
          <p><strong>Capital:</strong> {selectedCountry.capital || "N/A"}</p>
          <p><strong>Region:</strong> {selectedCountry.region}</p>
          <p><strong>Subregion:</strong> {selectedCountry.subregion}</p>
          <p><strong>Population:</strong> {selectedCountry.population.toLocaleString()}</p>
          <p><strong>Area:</strong> {selectedCountry.area.toLocaleString()} km²</p>
          <p><strong>Demonym:</strong> {selectedCountry.demonym}</p>
          <p><strong>Timezones:</strong> {selectedCountry.timezones.join(", ")}</p>
          <p><strong>Currencies:</strong> {selectedCountry.currencies.map(c => c.name).join(", ")}</p>
          <p><strong>Languages:</strong> {selectedCountry.languages.map(l => l.name).join(", ")}</p>
          <p>
            <strong>Location:</strong>{" "}
            <a
              href={`https://www.google.com/maps?q=${selectedCountry.latlng[0]},${selectedCountry.latlng[1]}`}
              target="_blank"
              rel="noreferrer"
              className="text-blue-500 underline hover:text-blue-700"
            >
              Click here to visit Map
            </a>
          </p>
        </div>
      </div>
    </div>
  </div>
)}


    </div>
    </div>
  );
};

export default Home;
