/**
 * JS 工具库 - 统一入口
 * 
 * 使用方式:
 *   const utils = require('./src');
 *   utils.capitalize('hello');   // 'Hello'
 *   utils.unique([1,1,2]);      // [1, 2]
 *   utils.formatDate();         // '2025-01-01'
 */

const stringUtils = require('./string');
const arrayUtils = require('./array');
const dateUtils = require('./date');

module.exports = {
  // 字符串工具
  ...stringUtils,
  // 数组工具
  ...arrayUtils,
  // 日期工具
  ...dateUtils,
};

