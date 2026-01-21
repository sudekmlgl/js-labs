function groupBy(items, key) {
  const result = {};


  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const groupKey = item[key];


    if (result[groupKey] === undefined) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
  }
  return result;
}
