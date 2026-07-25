# 实时汇率换算

一个无需构建步骤的静态汇率换算页面。页面通过 Frankfurter v2 API 获取最新可用的央行参考汇率，并在浏览器内完成换算。

## 本地预览

```bash
python3 -m http.server 4173 --directory currency-converter
```

然后访问 `http://localhost:4173`。

## 数据说明

- 数据源：Frankfurter API（来自多家央行的公开参考汇率）
- 页面打开时立即获取，之后每 30 分钟自动刷新
- 网络失败时优先显示上一次成功获取的缓存，并明确标记缓存状态
- 参考汇率不等于银行、信用卡或汇款平台的最终成交价

