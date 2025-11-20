// src/utils/datePageTitle.js
const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function getEnglishDatePageTitle(month, day) {
  const name = MONTHS_EN[month - 1];
  return `${name}_${day}`; // e.g., January_1
}
