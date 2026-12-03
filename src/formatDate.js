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
  const dateObject = {};
  const result = [];

  for (let i = 0; i < 3; i++) {
    dateObject[fromFormat[i]] = dateParts[i];
  }

  if (dateObject.YYYY) {
    dateObject.YY = dateObject.YYYY.slice(-2);
  } else {
    if (Number(dateObject.YY) < 30) {
      dateObject.YYYY = '20' + dateObject.YY;
    } else {
      dateObject.YYYY = '19' + dateObject.YY;
    }
  }

  for (let i = 0; i < 3; i++) {
    result.push(dateObject[toFormat[i]]);
  }

  return result.join(toFormat[3]);
}

module.exports = formatDate;
