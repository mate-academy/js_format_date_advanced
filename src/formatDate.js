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
  const parsedFromDate = date.split(fromSeparator);

  const fromDate = {
    [fromFormat[0]]: parsedFromDate[0],
    [fromFormat[1]]: parsedFromDate[1],
    [fromFormat[2]]: parsedFromDate[2],
  };

  if (fromFormat.includes('YY') && toFormat.includes('YYYY')) {
    if (fromDate.YY < 30) {
      fromDate.YYYY = `20${fromDate.YY}`;
    } else {
      fromDate.YYYY = `19${fromDate.YY}`;
    }
  }

  if (fromFormat.includes('YYYY') && toFormat.includes('YY')) {
    fromDate.YY = fromDate.YYYY.slice(2);
  }

  return [
    fromDate[toFormat[0]],
    fromDate[toFormat[1]],
    fromDate[toFormat[2]],
  ].join(toSeparator);
}

module.exports = formatDate;
