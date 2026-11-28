# Folio Android 字体对照测试

同一份 Android 源码和布局，两种字体方案。原签名，Android 9 及以上，内部版本 121。下载任意一个安装，换另一版时直接覆盖即可。

| 版本 | 使用的字体 | 安装包 | 对应源码 |
| --- | --- | --- | --- |
| 原样版 | 沿用压缩包中的字体配置 | [下载 APK](https://github.com/Fish-zjuer/Folio/releases/download/v0.23-test.17-type-ab/folio-0.23-test.17-type-system.apk) | [源码 ZIP](https://github.com/Fish-zjuer/Folio/releases/download/v0.23-test.17-type-ab/folio-0.23-test.17-type-system-source.zip) |
| 内置字体版 | Newsreader、Plus Jakarta Sans、Noto Serif SC 和 Noto Sans SC | [下载 APK](https://github.com/Fish-zjuer/Folio/releases/download/v0.23-test.17-type-ab/folio-0.23-test.17-type-fonts.apk) | [源码 ZIP](https://github.com/Fish-zjuer/Folio/releases/download/v0.23-test.17-type-ab/folio-0.23-test.17-type-fonts-source.zip) |

内置字体可离线使用。中文用常用字子集，其他字由系统字体补齐。对照时可以看课表、关系网、学业和待办弹层。

两版各通过 373 项前端测试。在 390×844 和 360×740 下检查了字体加载及主要页面，Android 真机待复测。附件的 SHA-256 见 `SHA256SUMS.txt`。
