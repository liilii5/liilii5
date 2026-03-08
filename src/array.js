/**
 * 数组工具模块
 */

/** 数组去重 */
function unique(arr) {
  return [...new Set(arr)];
}

/** 数组扁平化 */
function flatten(arr) {
  return arr.reduce((acc, val) =>
    Array.isArray(val) ? acc.concat(flatten(val)) : acc.concat(val), []);
}

/** 数组分块 */
function chunk(arr, size = 1) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

/** 获取数组最后一个元素 */
function last(arr) {
  if (!arr || arr.length === 0) return undefined;
  return arr[arr.length - 1];
}

/** 数组求和 */
function sum(arr) {
  return arr.reduce((acc, val) => acc + val, 0);
}

module.exports = { unique, flatten, chunk, last, sum };

