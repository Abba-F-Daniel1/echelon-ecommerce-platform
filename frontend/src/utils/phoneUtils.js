/* eslint-disable default-case */
export const formatPhoneNumber = (number, countryCode = 'US') => {
  if (!number) return number;

  const cleaned = number.replace(/\D/g, "");

  switch (countryCode) {
    case 'US':
    case 'CA':
      const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
      if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
      }
      break;
    case 'GB':
      // UK mobile format
      const ukMatch = cleaned.match(/^(\d{4})(\d{6})$/);
      if (ukMatch) {
        return `${ukMatch[1]} ${ukMatch[2]}`;
      }
      break;
    case 'NG':
      // Nigeria format
      // Handle numbers with or without the leading 0
      let ngNumber = cleaned;
      if (ngNumber.startsWith('0')) {
        ngNumber = ngNumber.substring(1);
      }

      // Format for different Nigerian number patterns
      if (ngNumber.length === 10) {
        // Standard mobile number format: 0803 123 4567
        const ngMatch = ngNumber.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (ngMatch) {
          return `0${ngMatch[1]} ${ngMatch[2]} ${ngMatch[3]}`;
        }
      } else if (ngNumber.length === 7) {
        // Landline format: 01 234 5678
        const ngLandMatch = ngNumber.match(/^(\d{1})(\d{3})(\d{3})$/);
        if (ngLandMatch) {
          return `0${ngLandMatch[1]} ${ngLandMatch[2]} ${ngLandMatch[3]}`;
        }
      }
      break;
  }

  return cleaned;
};

export const validatePhoneNumber = (number, countryCode = 'US') => {
  if (!number) return false;

  const cleaned = number.replace(/\D/g, "");

  switch (countryCode) {
    case 'US':
    case 'CA':
      return cleaned.length === 10;
    case 'GB':
      return cleaned.length === 10 || cleaned.length === 11;
    case 'NG':
      // Nigerian validation rules
      if (cleaned.startsWith('0')) {
        // If number starts with 0, should be 11 digits total
        return cleaned.length === 11 && isValidNigerianPrefix(cleaned);
      } else {
        // Without leading 0, should be 10 digits
        return cleaned.length === 10 && isValidNigerianPrefix('0' + cleaned);
      }
    default:
      return cleaned.length >= 7;
  }
};

// Helper function to validate Nigerian phone number prefixes
const isValidNigerianPrefix = (number) => {
  // Major Nigerian network prefixes
  const validPrefixes = [
    // MTN
    '0803', '0806', '0703', '0706', '0813', '0816', '0810', '0814', '0903', '0906',
    // Glo
    '0805', '0807', '0705', '0815', '0811', '0905',
    // Airtel
    '0802', '0808', '0708', '0812', '0701', '0902', '0907',
    // 9mobile (formerly Etisalat)
    '0809', '0817', '0818', '0909', '0908',
    // Landline
    '01', '02', '03', '04', '05', '06', '07', '08', '09'
  ];

  // Check if the number starts with any valid prefix
  return validPrefixes.some(prefix => number.startsWith(prefix));
};

// Function to get international format
export const getInternationalFormat = (number, countryCode = 'US') => {
  if (!number) return number;

  const cleaned = number.replace(/\D/g, "");

  switch (countryCode) {
    case 'NG':
      // Remove leading 0 if present
      let ngNumber = cleaned.startsWith('0') ? cleaned.substring(1) : cleaned;
      return `+234 ${ngNumber}`;
    case 'US':
    case 'CA':
      return `+1 ${cleaned}`;
    case 'GB':
      return `+44 ${cleaned.startsWith('0') ? cleaned.substring(1) : cleaned}`;
    default:
      return cleaned;
  }
};