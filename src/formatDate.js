'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const oldSeparator = fromFormat[fromFormat.length - 1];
  const newSeparator = toFormat[toFormat.length - 1];
  const dateParts = date.split(oldSeparator);
  const values = {};

  for (let i = 0; i < dateParts.length; i++) {
    values[fromFormat[i]] = dateParts[i];
  }

  if (values.YYYY === undefined) {
    const century = Number(values.YY) < 30 ? '20' : '19';

    values.YYYY = century + values.YY;
  } else {
    values.YY = values.YYYY.slice(-2);
  }

  return toFormat
    .slice(0, -1)
    .map((part) => values[part])
    .join(newSeparator);
}

module.exports = formatDate;
