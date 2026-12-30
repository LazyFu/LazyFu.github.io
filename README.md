# LazyFu's Blog

[个人博客](https://lazyfu.me/) · [文章归档](https://lazyfu.me/tags.html) · [RSS](https://lazyfu.me/feed.xml)

记录 Linux、部署、编程项目和日常生活。网站使用 Jekyll 构建，托管在 GitHub Pages。主题、样式和交互脚本都在这个仓库里。

## 本地预览

安装 Ruby 和 Bundler 后，在仓库根目录运行

```sh
bundle install
bundle exec jekyll serve
```

打开 [localhost:4000](http://localhost:4000/)。修改 `_config.yml` 后需要重启预览服务。运行 `bundle exec jekyll build` 可将静态网站生成到 `_site/`。

## 写作与维护

- 在 `_posts/` 下新建 `YYYY-MM-DD-标题.md`。VS Code 中输入 `jekyll-post` 可插入文章模板，用 `section` 设置分类，`tags` 设置标签。
- 图片放在 `assets/images/`，输入 `jekyll-img` 可插入带宽度的 Markdown 图片。文章目录由正文标题自动生成。
- 在 `index.markdown` 中修改首页签名和文章数量。`tags.html` 负责文章归档及搜索数据。
- 页面布局在 `_layouts/`，共用组件在 `_includes/`。样式由 `assets/main.scss` 引入 `_sass/` 下的模块。搜索、主题切换和文章交互脚本位于 `assets/`。

## 授权

| 内容 | 授权方式 |
| --- | --- |
| LazyFu 原创的网站源码和文章中的原创示例代码 | [MIT](LICENSE.txt) |
| Linux 与系统、部署与运维、编程与项目、网络安全、工具与效率这五个分类中的原创文章文字 | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en) |
| 其他原创内容 | 保留所有权利 |

第三方代码、引文、图片等沿用原权利人的授权条款。浅色代码高亮配色改编自 Minima，原 MIT 声明保留在 [高亮样式文件](_sass/_highlight.scss) 中。

复用主题时，请替换个人内容、`_config.yml` 中的站点信息和 `CNAME`。转载文章及其他使用方式请参阅[网站授权说明](https://lazyfu.me/license/)。
