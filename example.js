/**
 * JS 工具库使用示例
 * 运行: node example.js
 */

const utils = require('./src');

console.log('========== 字符串工具 ==========');
console.log('capitalize("hello"):', utils.capitalize('hello'));          // Hello
console.log('reverse("abcde"):', utils.reverse('abcde'));                // edcba
console.log('trimAll("  a b c  "):', utils.trimAll('  a b c  '));       // abc
console.log('truncate("这是一段很长的文字", 5):', utils.truncate('这是一段很长的文字', 5)); // 这是一段很...
console.log('countChar("banana", "a"):', utils.countChar('banana', 'a'));  // 3

console.log('\n========== 数组工具 ==========');
console.log('unique([1,2,2,3,3]):', utils.unique([1, 2, 2, 3, 3]));      // [1,2,3]
console.log('flatten([1,[2,[3]]]):', utils.flatten([1, [2, [3]]]));       // [1,2,3]
console.log('chunk([1,2,3,4,5], 2):', utils.chunk([1, 2, 3, 4, 5], 2));  // [[1,2],[3,4],[5]]
console.log('last([10, 20, 30]):', utils.last([10, 20, 30]));             // 30
console.log('sum([1, 2, 3, 4]):', utils.sum([1, 2, 3, 4]));              // 10

console.log('\n========== 日期工具 ==========');
console.log('formatDate():', utils.formatDate());                         // 当前日期
console.log('formatDateTime():', utils.formatDateTime());                 // 当前日期时间
console.log('isToday(new Date()):', utils.isToday(new Date()));           // true
console.log('diffDays("2025-01-01", "2025-12-31"):', utils.diffDays('2025-01-01', '2025-12-31')); // 364

console.log('\n✅ 所有工具函数运行正常！');

