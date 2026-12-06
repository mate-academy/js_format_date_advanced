'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const parts = date.split(fromFormat[3]);
  const dateParts = {};

  for (let i = 0; i < 3; i++) {
    dateParts[fromFormat[i]] = parts[i];
  }

  if (dateParts.YYYY !== undefined) {
    dateParts.YY = dateParts.YYYY.slice(2);
  }

  if (dateParts.YYYY === undefined) {
    if (dateParts.YY < 30) {
      dateParts.YYYY = '20' + dateParts.YY;
    } else {
      dateParts.YYYY = '19' + dateParts.YY;
    }
  }

  const result = [];

  for (let i = 0; i < 3; i++) {
    result[result.length] = dateParts[toFormat[i]];
  }

  return result.join(toFormat[3]);
}

module.exports = formatDate;
