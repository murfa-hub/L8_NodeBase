function sortStrings(arr) {
  return arr
    .map(s => s.replace(/\s/g, ''))
    .filter(s => s.length > 0)
    .sort((a, b) => a.localeCompare(b));
}

module.exports = { sortStrings };