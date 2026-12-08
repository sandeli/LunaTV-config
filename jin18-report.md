# jin18 深度检测报告（接口 + 播放）

- 时间：2026-12-08 12:09 CST
- 总数：21，结果：OK 6 / PLAY_FAIL 7 / PLAY_PAGE 8
- 判定：OK = 列表、详情、m3u8、分片全通；API_FAIL = 接口层失败；PLAY_FAIL = 接口活但播不了；PLAY_PAGE = 播放地址是网页链接（非直链 m3u8），靠客户端解析播放，不算故障，仅提示；NO_PLAY_URL = 详情里没有播放地址。

| 源 | 结论 | 说明 |
|---|---|---|
| 🎬-爱奇艺- | ✅ OK | list+detail+m3u8+segment ok |
| 🎬360 资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬暴风资源 | ❌ PLAY_FAIL | m3u8 HTTP 404 |
| 🎬电影天堂 | ⚠️ PLAY_PAGE | play url not m3u8: https://vip.dytt-kan.com/share/21eca1b8f66e8247daca8dd2fecd844c |
| 🎬非凡资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://super.ffzy-online6.com/share/85e43237b3fb87d881c757f44f1b0357 |
| 🎬光速资源 | ❌ PLAY_FAIL | play error: fetch failed |
| 🎬豪华资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://play.hhuus.com/play/eVOJX09a |
| 🎬红牛资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://hn.bfvvs.com/play/aOYJN5Gd |
| 🎬极速资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://vv.jisuzyv.com/play/zbq6OgGd |
| 🎬金鹰点播 | ⚠️ PLAY_PAGE | play url not m3u8: https://hd.kuktxu.com/play/DbDg3mna |
| 🎬猫眼资源 | ❌ PLAY_FAIL | play error: fetch failed |
| 🎬茅台资源 | ❌ PLAY_FAIL | play error: fetch failed |
| 🎬魔都动漫 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬魔都资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬如意资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬速播资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://play.xluuss.com/play/NbWmKMQe |
| 🎬无尽资源 | ❌ PLAY_FAIL | m3u8 HTTP 403 |
| 🎬新浪资源 | ❌ PLAY_FAIL | play error: fetch failed |
| 🎬最大资源 | ❌ PLAY_FAIL | m3u8 HTTP 403 |
| 🎬iKun资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬U酷影视 | ⚠️ PLAY_PAGE | play url not m3u8: https://ukzyvod3.ukubf5.com/share/vPmq0XSbZf |
