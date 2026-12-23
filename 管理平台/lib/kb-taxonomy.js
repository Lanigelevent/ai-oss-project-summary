'use strict';
// 知识库分类事实源：能力方向（A~K、M）、领域→方向映射、领域中文标签。
// kb-docs（写入知识库 Markdown）与 knowledge-export（汇总导出）此前各自维护一份
// DIRECTIONS / DOMAIN_TO_DIRECTION，knowledge.js 又维护一份 DOMAIN_LABEL；
// 三份表已出现字段漂移，统一收敛到这里，任何一侧新增领域只改这一个文件。
const DIRECTIONS = {
  A: { name: 'Agent 执行循环与工程能力', desc: 'Harness 内核、工具循环、权限审批、检查点、上下文与多 Agent 编排' },
  B: { name: '工具接入能力', desc: 'MCP、工具协议、浏览器/桌面自动化与工具平台' },
  C: { name: '模型服务能力', desc: '推理服务、前缀缓存、量化、网关与模型路由' },
  D: { name: 'RAG 与知识能力', desc: '检索、知识库、记忆层、引用溯源与知识治理' },
  E: { name: '内容生成能力', desc: '图像、视频、语音、数字人与 3D 内容生成' },
  F: { name: '应用形态能力', desc: '聊天门户、工作流、低代码平台与垂直应用' },
  G: { name: '具身智能与科学计算', desc: '机器人 VLA、蛋白分子、气象地球科学与定理证明' },
  H: { name: '视觉基础能力', desc: '检测、分割、人脸与 GUI Grounding 视觉底座' },
  I: { name: '安全与合规能力', desc: '脱敏、漏洞扫描、红队、内容安全与注入防护' },
  J: { name: '数据与训练基建', desc: '数据合成、训练管线、深度学习框架与模型竞技场' },
  K: { name: '学习与参考资源', desc: 'Cookbook、课程、提示词库与生态导航' },
  M: { name: '移动端能力', desc: '端侧推理、移动 App、手机 GUI Agent 与端侧语音' }
};

const DOMAIN_TO_DIRECTION = {
  harness: 'A', agent: 'A', eval: 'A', protocol: 'B', model: 'C', cache: 'C',
  rag: 'D', memory: 'D', security: 'I', general: 'K',
  content: 'E', app: 'F', embodied: 'G', vision: 'H', data: 'J', mobile: 'M'
};

const DOMAIN_LABELS = {
  harness: 'Harness', agent: 'Agent', rag: 'RAG/知识', eval: '评测', memory: '记忆',
  cache: '缓存', protocol: '协议', security: '安全/治理', model: '模型/推理', general: '通用',
  content: '内容生成', app: '应用形态', embodied: '具身智能', vision: '视觉', data: '数据与训练', mobile: '移动端'
};

/** 领域 → 能力方向字母；未知领域落到「学习与参考资源」（K）。 */
function directionOf(domain) { return DOMAIN_TO_DIRECTION[domain] || 'K'; }

module.exports = { DIRECTIONS, DOMAIN_TO_DIRECTION, DOMAIN_LABELS, directionOf };
