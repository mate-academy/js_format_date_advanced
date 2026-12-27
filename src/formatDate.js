'use strict';

const PART_LENGTH = 2;
const FULL_YEAR_LENGTH = 4;
const SHORT_YEAR_LENGTH = 2;

/**
 * @param {string} date
 * @param {string} fromFormat
 * @param {string} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const separators = ['-', '.', '/', ' '];
  const separator = separators.find(char => date.includes(char));
  const parts = date.split(separator);
  const fromParts = fromFormat.split('-');
  const values = {};

  fromParts.forEach((part, index) => {
    values[part] = parts[index];
  });

  const day = values.DD || values.D;
  const month = values.MM || values.M;
  const year = values.YYYY || values.YY;
  const normalized = {
    D: String(Number(day)),
    DD: day.padStart(PART_LENGTH, '0'),
    M: String(Number(month)),
    MM: month.padStart(PART_LENGTH, '0'),
    YY: year.slice(-SHORT_YEAR_LENGTH),
    YYYY: year.length === SHORT_YEAR_LENGTH
      ? `20${year}`
      : year.padStart(FULL_YEAR_LENGTH, '0'),
  };

  return toFormat
    .split('-')
    .map(part => normalized[part])
    .join(separator);
}

module.exports = formatDate;
