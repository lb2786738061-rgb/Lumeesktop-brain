# 贡献指南

感谢你愿意改进 Lume Desktop。这个仓库是 Windows x64 桌面客户端源码，包含 C++17 原生代码、WebView2 界面、测试与打包脚本。提交改动前请先确认问题或功能范围，避免把无关重构、格式化和功能修改混在同一个 PR 里。

## 开始之前

- 构建环境、工具版本和完整命令见 [`BUILDING.md`](BUILDING.md)。
- 只支持在 Windows x64 上构建原生程序；界面测试需要 Node.js 24.x。
- 首次 CMake 配置会从 nuget.org 下载固定版本的 WebView2 SDK 并校验 SHA-256，需要网络。
- 服务端实现和 `mpv.exe` 不在本仓库内。涉及账号、壁纸目录、更新服务或动态壁纸播放的改动，请在 PR 中说明你实际验证到了哪一层、哪些部分依赖外部服务或运行时。

## 本地验证

界面测试：

```bat
cd native-rebuild\ui
node --test "tests/*.test.js"
```

原生 Release 构建（在 x64 Native Tools Command Prompt for VS 2022 中）：

```bat
chcp 65001
cd native-rebuild
cmake --preset windows-release
cmake --build --preset windows-release
```

原生测试：

```bat
ctest --preset windows-release
```

部分原生测试依赖真实桌面、窗口、显卡、WebView2、Shell 或其他系统状态，在无桌面环境中可能失败或跳过。CI 只运行界面测试、Release 构建和一小组不依赖真实桌面/mpv/账号的原生测试；如果你的改动触及窗口、任务栏、Dock、壁纸、材质、音乐宿主或打包流程，请尽量在真实 Windows 桌面上补充验证，并在 PR 中写明系统版本和验证步骤。

## 提交改动

- 一个 PR 聚焦一个问题或一组紧密相关的改动。
- 修复 bug 时说明复现条件、根因和修复方式；能补测试时请补回归测试。
- 不要为了让测试通过而简单删除测试、跳过测试或放宽安全校验。只有确认功能变化是有意且旧基线过期时，才更新快照/hash，并在 PR 中逐项说明。
- 不要提交账号令牌、密码、个人路径、未脱敏日志、截图中的私人信息，或任何第三方平台的凭据。
- 新增第三方代码、字体、图标、图片或数据时，必须同时提交来源、版本、许可原文或 NOTICE/SOURCES 记录，并更新 [`THIRD-PARTY.md`](THIRD-PARTY.md)。不要提交许可不明的资源。
- 本项目按 AGPL-3.0 发布；提交贡献即表示你有权按该许可提供这部分代码。第三方组件保留其原有许可。
- “Lume”名称、标志和图标不在 AGPL 授权范围内。分发修改版时请使用自己的名称和图标，不要让用户误以为是官方版本。

## Issue 与日志隐私

提交 bug 时请提供 Lume 版本或源码提交号、Windows 版本、复现步骤、预期行为和实际行为。日志、截图和录屏上传前请移除或遮挡账号令牌、邮箱、个人文件路径、聊天内容、壁纸/歌单等私人信息。安全问题不要写进公开 Issue，见 [`SECURITY.md`](SECURITY.md)。
