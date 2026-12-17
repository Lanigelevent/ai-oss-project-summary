'use strict';
// 集中共享状态：跨模块可变字段放在 S 上（ESM 导入绑定不可重新赋值）
export const S = { currentView: 'overview', silentMode: false, mapDrag: null };
export const state = { config: null, general: null, sources: [], tasks: [], overview: null, categories: [], resPage: 1, resCategory: '', resQ: '' };
