'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */

function formatDate(date, fromFormat, toFormat) {
  let result = '';
  const dateFrom = {
    dateSeparator: fromFormat[fromFormat.length - 1],
  };
  const dateTo = {
    dateSeparator: toFormat[toFormat.length - 1],
  };
  const partedDate = date.split(dateFrom.dateSeparator);

  // dateFrom Object
  dateFrom[fromFormat[0]] = partedDate[0];
  dateFrom[fromFormat[1]] = partedDate[1];
  dateFrom[fromFormat[2]] = partedDate[2];

  // dateTo Object
  dateTo.DD = dateFrom.DD;
  dateTo.MM = dateFrom.MM;

  for (const ch of toFormat) {
    if (ch === 'YYYY') {
      dateTo.YYYY = 0;
    }

    if (ch === 'YY') {
      dateTo.YY = 0;
    }
  }

  if (Object.hasOwn(dateFrom, 'YYYY')) {
    if (Object.hasOwn(dateTo, 'YY')) {
      dateTo.YY = dateFrom.YYYY.slice(2);
    } else {
      dateTo.YYYY = dateFrom.YYYY;
    }
  }

  if (Object.hasOwn(dateFrom, 'YY')) {
    if (Object.hasOwn(dateTo, 'YYYY')) {
      if (dateFrom.YY < 30) {
        dateTo.YYYY = '20' + dateFrom.YY;
      } else {
        dateTo.YYYY = '19' + dateFrom.YY;
      }
    }
  }

  for (let i = 0; i < toFormat.length - 1; i++) {
    result = result + dateTo[toFormat[i]];

    if (i < toFormat.length - 2) {
      result += dateTo.dateSeparator;
    }
  }

  return result;
}

module.exports = formatDate;
