'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const dateInArray = date.split(fromFormat[3]);
  const termDateInArray = [...dateInArray];

  if (fromFormat.includes('YYYY') && toFormat.includes('YY')) {
    dateInArray[fromFormat.indexOf('YYYY')] =
      termDateInArray[fromFormat.indexOf('YYYY')].slice(-2);
    fromFormat[fromFormat.indexOf('YYYY')] = 'YY';
  } else if (fromFormat.includes('YY') && toFormat.includes('YYYY')) {
    if (+termDateInArray[fromFormat.indexOf('YY')] >= 30) {
      const term = termDateInArray[fromFormat.indexOf('YY')];

      dateInArray[fromFormat.indexOf('YY')] = `19${term}`;
      fromFormat[fromFormat.indexOf('YY')] = 'YYYY';
    } else if (+termDateInArray[fromFormat.indexOf('YY')] < 30) {
      const term = termDateInArray[fromFormat.indexOf('YY')];

      dateInArray[fromFormat.indexOf('YY')] = `20${term}`;
      fromFormat[fromFormat.indexOf('YY')] = 'YYYY';
    }
  }

  const firstMovesToIndex = toFormat.indexOf(fromFormat[0]);
  const secondMovesToIndex = toFormat.indexOf(fromFormat[1]);
  const thirdMovesToIndex = toFormat.indexOf(fromFormat[2]);

  termDateInArray[firstMovesToIndex] = dateInArray[0];
  termDateInArray[secondMovesToIndex] = dateInArray[1];
  termDateInArray[thirdMovesToIndex] = dateInArray[2];

  const result = [...termDateInArray];

  return result.join(toFormat[3]);
}

module.exports = formatDate;
