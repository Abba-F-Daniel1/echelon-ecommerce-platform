import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { countries } from "./countries";

const CountrySelector = ({ selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center px-3 py-2 space-x-2 hover:bg-gray-50"
      >
        <img
          src={selected.image}
          alt={`${selected.name} flag`}
          className="w-5 h-5 object-cover rounded-sm"
        />
        <span className="text-sm text-gray-600">{selected.dialCode}</span>
        <ChevronDown className="w-5 h-5 text-gray-400" />
      </button>

      {isOpen && (
        <div className="absolute z-10 w-64 mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
          {countries.map((country) => (
            <button
              key={country.code}
              onClick={() => {
                onSelect(country);
                setIsOpen(false);
              }}
              className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3"
            >
              <img
                src={country.image}
                alt={`${country.name} flag`}
                className="w-5 h-5 object-cover rounded-sm"
              />
              <div className="flex flex-col">
                <span className="text-sm font-medium">{country.name}</span>
                <span className="text-xs text-gray-500">
                  {country.dialCode}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CountrySelector;
