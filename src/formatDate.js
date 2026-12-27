'use strict';

const YEAR_PIVOT = 30;
const FULL_YEAR_LENGTH = 4;
const SHORT_YEAR_LENGTH = 2;
const CENTURY_1900 = '19';
const CENTURY_2000 = '20';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const separator = fromFormat[fromFormat.length - 1];
  const parts = date.split(separator);
  const values = {};

  fromFormat.slice(0, -1).forEach((token, index) => {
    values[token[0]] = parts[index];
  });

  const year = values.Y;

  if (year.length === SHORT_YEAR_LENGTH) {
    const century = Number(year) < YEAR_PIVOT
      ? CENTURY_2000
      : CENTURY_1900;

    values.Y = century + year;
  }

  const outputSeparator = toFormat[toFormat.length - 1];

  return toFormat.slice(0, -1).map((token) => {
    if (token === 'YYYY') {
      return values.Y.padStart(FULL_YEAR_LENGTH, '0');
    }

    if (token === 'YY') {
      return values.Y.slice(-SHORT_YEAR_LENGTH);
    }

    return values[token[0]].padStart(SHORT_YEAR_LENGTH, '0');
  }).join(outputSeparator);
}

module.exports = formatDate;
