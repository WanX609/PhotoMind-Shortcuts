# PhotoMind Shortcuts · 自定义快捷键

[下载已签名插件](https://github.com/WanX609/PhotoMind-Shortcuts/releases/latest) · [PhotoMind 主程序](https://github.com/WanX609/PhotoMind) · [插件开发接口](https://github.com/WanX609/PhotoMind/blob/main/plugins/API.md)

在 PhotoMind 0.16.0 及以上版本打开「插件」，安装并启用「自定义快捷键」。离线时可从文件安装 `photomind.shortcuts.pmpack`。

1. 进入「设置 → 快捷键」，按操作名称或组合键搜索。
2. 点按键，录入新的组合。出现冲突时先核对原操作，再选择替换或取消。
3. 可只看已修改的操作，清除某一项，或恢复默认。停用插件会恢复默认按键并保留自定义配置。

插件只在设置页运行。它接收命令列表、搜索词和明确录入的候选按键。普通绘画按键由 PhotoMind 直接处理，插件无需监听键盘、读取工程或连接网络。

## 配置文件

Windows 当前用户的 `%LOCALAPPDATA%\PhotoMind\keybindings.json` 只存有改动的项。可以请 Agent 在关闭设置页后修改，例如

```json
{"tool:pen":"P","undo":"Ctrl+U"}
```

重新打开快捷键页即可载入。空字符串代表取消绑定，删除一项恢复默认。出现重复按键或无效配置时，软件保留文件并使用默认键位。

## 开发

[源码](plugins/shortcuts)使用 [MIT](LICENSE)。在仓库根目录验证源码与发布包一致性，签名由 PhotoMind 校验。

```sh
python scripts/pack_plugin.py plugins/shortcuts plugins/photomind.shortcuts.pmpack --check
node --test tests/worker.test.cjs
```

接口为 `settings.shortcuts`，只请求 `shortcuts.configure`。发布自己的版本请使用独立编号和版本号。[人机协作插件](https://github.com/WanX609/PhotoMind-Collaboration)独立发布。
