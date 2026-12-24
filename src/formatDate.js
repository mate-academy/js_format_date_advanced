'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const dateParts = date.split(fromFormat[3]);
  const dateValues = {};

  for (let i = 0; i < 3; i++) {
    dateValues[fromFormat[i]] = dateParts[i];
  }

  if (dateValues.YYYY) {
    dateValues.YY = dateValues.YYYY.slice(-2);
  }

  if (dateValues.YY && !dateValues.YYYY) {
    const year = Number(dateValues.YY);

    if (year < 30) {
      dateValues.YYYY = `20${dateValues.YY}`;
    } else {
      dateValues.YYYY = `19${dateValues.YY}`;
    }
  }

  const result = [];

  for (let i = 0; i < 3; i++) {
    result.push(dateValues[toFormat[i]]);
  }

  return result.join(toFormat[3]); 
}
  
module.exports = formatDate;
