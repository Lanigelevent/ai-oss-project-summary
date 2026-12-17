## 变更说明

<!-- 改了什么、为什么改；关联 Issue 请写 Closes #123 -->

## 影响面

- [ ] 涉及公共契约（`/api/*` 语义、`data/*.json` 结构、`desktopAPI`、数据目录）→ 已在 CHANGELOG 说明并确认版本位
- [ ] 涉及研究库数据 → 经受控路径（`research_db.py` / `_refresh_meta.py`）写回，保留 digest 与修订留痕
- [ ] 涉及界面 → 已附深浅主题截图或说明

## 提交前检查

- [ ] `npm test` 通过
- [ ] `npm run lint` 与 `npm run typecheck` 无新增告警/错误
- [ ] `node scripts/check-coverage.mjs` 通过
- [ ] `npm run check:release` 通过（版本 / CHANGELOG / 文档一致）
- [ ] 新增或修改逻辑有对应测试；新 API 已更新 `test/contract.test.js`
- [ ] 未提交密钥、token、会话、运行数据或 `.workbuddy/` 等私有目录
- [ ] CHANGELOG `[Unreleased]` 已更新
