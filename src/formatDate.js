'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const separatorFrom = fromFormat.at(-1);
  const separatorTo = toFormat.at(-1);
  const dateList = date.split(separatorFrom);
  const dateObj = {};
  const CENTURY_CUTOFF = 30;
  const SHORT_YEAR_LENGTH = 2;

  for (let i = 0; i < fromFormat.length - 1; i++) {
    dateObj[fromFormat[i]] = dateList[i];
  }

  if (dateObj.YYYY) {
    dateObj.YY = dateObj.YYYY.slice(SHORT_YEAR_LENGTH);
  } else if (Number(dateObj.YY) < CENTURY_CUTOFF) {
    dateObj.YYYY = '20' + dateObj.YY;
  } else {
    dateObj.YYYY = '19' + dateObj.YY;
  }

  const newDate = [];

  for (let i = 0; i < toFormat.length - 1; i++) {
    newDate.push(dateObj[toFormat[i]]);
  }

  return newDate.join(separatorTo);
}

module.exports = formatDate;
