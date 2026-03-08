/**
 * 字符串工具模块
 */

/** 首字母大写 */
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/** 反转字符串 */
function reverse(str) {
  if (!str) return '';
  return str.split('').reverse().join('');
}

/** 去除首尾空格 */
function trimAll(str) {
  if (!str) return '';
  return str.replace(/\s+/g, '');
}

/** 截断字符串，超出部分用 ... 代替 */
function truncate(str, maxLength = 20) {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '...';
}

/** 统计字符出现次数 */
function countChar(str, char) {
  if (!str || !char) return 0;
  return str.split(char).length - 1;
}

module.exports = { capitalize, reverse, trimAll, truncate, countChar };

