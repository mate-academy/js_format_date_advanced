'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const fromSeparator = fromFormat[3];
  const toSeparator = toFormat[3];
  const values = date.split(fromSeparator);
  const dateParts = {};

  for (let i = 0; i < values.length; i++) {
    dateParts[fromFormat[i]] = values[i];
  }

  if (dateParts.YYYY) {
    dateParts.YY = dateParts.YYYY.slice(-2);
  } else {
    const century = Number(dateParts.YY) < 30 ? '20' : '19';

    dateParts.YYYY = century + dateParts.YY;
  }

  return toFormat
    .slice(0, 3)
    .map((part) => dateParts[part])
    .join(toSeparator);
}

module.exports = formatDate;
