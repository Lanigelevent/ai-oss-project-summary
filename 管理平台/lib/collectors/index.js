'use strict';
// 数据源插件注册表：新增类型只需一个文件 + 一行 register(name, { collect, test? })
// 安全边界：URL 仅允许 http(s)；本地源限定工作区根目录内并拒绝符号链接；单文件 < 2 MB、单次 <= 200 条
const registry = new Map();

function register(name, impl) {
  if (!name || !impl || typeof impl.collect !== 'function') throw new Error('数据源插件需要 name 与 collect()');
  registry.set(String(name), impl);
  return impl;
}
function get(name) { return registry.get(String(name)) || null; }
function names() { return [...registry.keys()]; }

module.exports = { register, get, names };
