'use strict';

/**
 * @param {string} date
 * @param {string[]} fromFormat
 * @param {string[]} toFormat
 *
 * @returns {string}
 */
function formatDate(date, fromFormat, toFormat) {
  const fromSeparator = fromFormat[fromFormat.length - 1];
  const fromParts = fromFormat.slice(0, -1);

  const toSeparator = toFormat[toFormat.length - 1];
  const toParts = toFormat.slice(0, -1);

  const dateValues = date.split(fromSeparator);

  const parsed = {};

  fromParts.forEach((token, index) => {
    parsed[token] = dateValues[index];
  });

  if (parsed.YYYY !== undefined && parsed.YY === undefined) {
    parsed.YY = parsed.YYYY.slice(-2);
  } else if (parsed.YY !== undefined && parsed.YYYY === undefined) {
    const yearNum = Number(parsed.YY);
    const century = yearNum < 30 ? '20' : '19';

    parsed.YYYY = `${century}${parsed.YY}`;
  }

  const formattedValues = toParts.map((token) => parsed[token]);

  return formattedValues.join(toSeparator);
}

module.exports = formatDate;
