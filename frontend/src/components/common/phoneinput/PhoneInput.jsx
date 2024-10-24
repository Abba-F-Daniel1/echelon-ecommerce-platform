import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import CountrySelector from "./CountrySelector";
import { countries } from "./countries";
import {
  formatPhoneNumber,
  validatePhoneNumber,
} from "../../../utils/phoneUtils";

const PhoneInput = () => {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isValid, setIsValid] = useState(false);

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/[^\d]/g, "");
    setPhoneNumber(value);
    setIsValid(validatePhoneNumber(value, selectedCountry.code));
  };

  return (
    <div className="w-full">
      <label className="block text-[10px] text-[#6C6C6C] font-bold uppercase mb-1">
        Phone
      </label>
      <div className="relative z-50">
        <div className="flex items-center border rounded-md overflow-hidden hover:border-gray-400 focus-within:border-gray-400 transition-colors">
          <CountrySelector
            selected={selectedCountry}
            onSelect={setSelectedCountry}
          />
          <input
            type="tel"
            value={formatPhoneNumber(phoneNumber, selectedCountry.code)}
            onChange={handlePhoneChange}
            className="flex-1 p-2 outline-none"
            placeholder="Enter phone number"
          />
          {isValid && (
            <div className="mr-2">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhoneInput;
