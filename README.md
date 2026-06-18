# MIDI Ear Trainer

个人自用的音高走向、音程和高低判断练习工具。

## GitHub Pages 自动部署

本仓库包含 GitHub Actions 工作流：

```text
.github/workflows/deploy-pages.yml
```

推送到 `main` 后，GitHub 会把下面的静态网站目录自动部署到 GitHub Pages：

```text
outputs/midi-ear-trainer
```

部署完成后，在手机浏览器打开 GitHub Pages 的 HTTPS 地址，即可添加到主屏幕作为 PWA 使用。
