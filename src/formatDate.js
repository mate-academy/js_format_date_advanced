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
  const oldDateArr = date.split(oldSeparator);
  const dateObj = {};

  for (let i = 0; i < oldDateArr.length; i++) {
    dateObj[fromFormat[i]] = oldDateArr[i];
  }

  const oldYear = dateObj['YYYY'] || dateObj['YY'];

  if (toFormat.includes('YYYY') && oldYear.length === 2) {
    dateObj['YYYY'] = dateObj['YY'] < 30 ? '20' + oldYear : '19' + oldYear;
  }

  if (toFormat.includes('YY') && oldYear.length === 4) {
    dateObj['YY'] = oldYear.slice(-2);
  }

  return toFormat
    .slice(0, -1)
    .map((el) => dateObj[el])
    .join(newSeparator);
}

module.exports = formatDate;
