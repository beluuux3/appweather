import React from "react";

export default function Sidebar({
  weatherData,
  city,
  showModal,
  setShowModal,
  searchQuery,
  handleSearch,
  citySuggestions,
  selectCity,
  getLocationAndFetchWeather,
  unit,
  darkMode,
}) {
  const convertTemp = (temp) => (unit === "C" ? temp : (temp * 9) / 5 + 32);

  return (
    <div
      className={`flex flex-col w-full h-full text-center py-5 md:w-[30%] md:min-w-[370px] md:h-full ${
        darkMode ? "bg-[#1E213A]" : "bg-[#1370db]"
      }`}
    >
      <div className="flex items-center justify-between px-16">
        <button
          aria-label="Search for Places"
          className="bg-[#6E707A] p-1 px-4"
          onClick={() => setShowModal(true)}
        >
          Search for Places
        </button>
        <button
          aria-label="Location Button"
          className="bg-[#6E707A] p-2 rounded-full"
          onClick={getLocationAndFetchWeather}
        >
          <img
            src="/images/location.svg"
            alt="Location Icon"
            width={20}
            height={20}
          />
        </button>
      </div>

      <div className="w-full h-80 relative flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('/images/others/Cloud-background.png')] bg-center bg-size-[150%_100%] opacity-5"></div>
        {weatherData && weatherData.list && weatherData.list.length > 0 && (
          <img
            src={`/images/weather/${weatherData.list[0].weather[0].icon}.png`}
            alt="Weather Icon"
            width={200}
            height={200}
            className="relative"
          />
        )}
      </div>
      <div className="flex flex-col items-center justify-center gap-10">
        {weatherData && weatherData.list ? (
          <>
            <h2 className="text-9xl mt-10 text-white font-bold">
              {Math.round(convertTemp(weatherData.list[0].main.temp))}°{unit}
            </h2>
            <h3 className="text-3xl mt-5 text-white font-semibold">
              {weatherData.list[0].weather[0].description}
            </h3>
            <p className="text-white font-medium">
              Today .{" "}
              {new Date().toLocaleDateString("en-GB", {
                weekday: "short",
                day: "numeric",
                month: "short",
              })}
            </p>
            <div className="flex gap-3">
              <img
                src="/images/location_on.svg"
                alt="Location Icon"
                width={20}
                height={20}
              />
              <span className="text-sm text-white font-medium">
                {weatherData.city.name}
              </span>
            </div>
          </>
        ) : (
          <p className="text-white font-medium">Loading...</p>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-y-0 left-0 bg-[#1E213A] flex flex-col p-5 text-center z-50 w-full md:w-[30%] h-auto">
          <button
            aria-label="Close Modal"
            className="self-end bg-none p-2 rounded-full mb-4 text-white text-xl"
            onClick={() => setShowModal(false)}
          >
            ✕
          </button>
          <input
            type="text"
            placeholder="Search location"
            value={searchQuery}
            onChange={handleSearch}
            className="bg-[#1E213A] border-white border-2 p-3 mb-4 text-white w-full placeholder:text-gray-400"
          />
          <div className="overflow-y-auto max-h-[400px] flex flex-col gap-2">
            {citySuggestions && citySuggestions.length > 0 ? (
              citySuggestions.map((cityOption, index) => (
                <button
                  key={index}
                  onClick={() => selectCity(cityOption.name)}
                  className="p-3 bg-[#1E213A] border border-[#6E707A] text-white text-left rounded-lg hover:bg-[#2E3140] transition-colors flex justify-between items-center"
                >
                  <span>{cityOption.name}</span>
                  <span className="text-sm text-gray-400">
                    {cityOption.state ? `${cityOption.state}, ` : ""}
                    {cityOption.country}
                  </span>
                </button>
              ))
            ) : searchQuery.trim().length > 2 ? (
              <p className="text-gray-400 p-3">No cities found</p>
            ) : (
              <p className="text-gray-400 p-3">
                Type at least 3 characters to search
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
