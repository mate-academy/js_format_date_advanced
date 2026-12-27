'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const fromSeparator = fromFormat.at(-1);
  const toSeparator = toFormat.at(-1);
  const dateParts = date.split(fromSeparator);
  const targetParts = toFormat.slice(0, -1);
  const result = [];

  for (const part of targetParts) {
    const index = fromFormat.indexOf(part);
    let value = dateParts[index];

    if (part === 'YY' || part === 'YYYY') {
      let yearIndex;

      if (fromFormat.includes('YYYY')) {
        yearIndex = fromFormat.indexOf('YYYY');
      } else {
        yearIndex = fromFormat.indexOf('YY');
      }

      const year = dateParts[yearIndex];

      value = convertYear(year, part);
    }

    result.push(value);
  }

  return result.join(toSeparator);
}

function convertYear(year, format) {
  if (format === 'YY') {
    return year.slice(-2);
  }

  if (format === 'YYYY' && year.length === 2) {
    if (Number(year) < 30) {
      return '20' + year;
    }

    return '19' + year;
  }

  return year;
}
module.exports = formatDate;
