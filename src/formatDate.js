'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const [, , , fromSep] = fromFormat;
  const onlyFromFormat = fromFormat.slice(0, 3);

  const [, , , toSep] = toFormat;
  const onlyToFormat = toFormat.slice(0, 3);

  const fromDate = date.split(fromSep);

  const fromYearPos = onlyFromFormat.findIndex((el) => el.includes('Y'));
  const fromMonthPos = onlyFromFormat.findIndex((el) => el.includes('M'));
  const fromDayPos = onlyFromFormat.findIndex((el) => el.includes('D'));

  const toYearPos = onlyToFormat.findIndex((el) => el.includes('Y'));
  const toMonthPos = onlyToFormat.findIndex((el) => el.includes('M'));
  const toDayPos = onlyToFormat.findIndex((el) => el.includes('D'));

  let year = fromDate[fromYearPos];
  const month = fromDate[fromMonthPos];
  const day = fromDate[fromDayPos];

  const fromDateYearDigits = year.length;
  const toDateYearDigits = onlyToFormat[toYearPos].length;

  if (toDateYearDigits !== fromDateYearDigits) {
    if (fromDateYearDigits === 2) {
      const currentYear = new Date().getFullYear();

      year = (currentYear % 100 >= +year ? '20' : '19') + year;
    } else {
      year = year.slice(-2);
    }
  }

  const toDate = new Array(3);

  toDate[toYearPos] = year;
  toDate[toMonthPos] = month;
  toDate[toDayPos] = day;

  return toDate.join(toSep);
}

module.exports = formatDate;
