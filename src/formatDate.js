'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const dateParts = {};
  const oldDateSeparator = fromFormat[fromFormat.length - 1];
  const newDateSeparator = toFormat[toFormat.length - 1];
  const dateValues = date.split(oldDateSeparator);

  for (let i = 0; i < dateValues.length; i++) {
    dateParts[fromFormat[i]] = dateValues[i];
  }

  if (dateParts.YYYY !== undefined) {
    dateParts.YY = dateParts.YYYY.slice(2);
  } else if (+dateParts.YY < 30) {
    dateParts.YYYY = `20${dateParts.YY}`;
  } else {
    dateParts.YYYY = `19${dateParts.YY}`;
  }

  const result = [];

  for (let i = 0; i < toFormat.length - 1; i++) {
    result.push(dateParts[toFormat[i]]);
  }

  return result.join(newDateSeparator);
}

module.exports = formatDate;
