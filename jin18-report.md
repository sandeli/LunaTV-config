# jin18 深度检测报告（接口 + 播放）

- 时间：2026-12-09 12:11 CST
- 总数：21，结果：OK 6 / PLAY_FAIL 5 / NO_PLAY_URL 1 / PLAY_PAGE 9
- 判定：OK = 列表、详情、m3u8、分片全通；API_FAIL = 接口层失败；PLAY_FAIL = 接口活但播不了；PLAY_PAGE = 播放地址是网页链接（非直链 m3u8），靠客户端解析播放，不算故障，仅提示；NO_PLAY_URL = 详情里没有播放地址。

| 源 | 结论 | 说明 |
|---|---|---|
| 🎬-爱奇艺- | ✅ OK | list+detail+m3u8+segment ok |
| 🎬360 资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬暴风资源 | ❌ PLAY_FAIL | m3u8 HTTP 404 |
| 🎬电影天堂 | ⚠️ NO_PLAY_URL | no play url for vod_id 85865 |
| 🎬非凡资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://super.ffzy-online6.com/share/2cbc9de73c182f899c4269d5199c196d |
| 🎬光速资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://v.gsuus.com/play/dJ6Nl7yd |
| 🎬豪华资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://play.hhuus.com/play/aM8Jo51e |
| 🎬红牛资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://hn.bfvvs.com/play/epY94jya |
| 🎬极速资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://vv.jisuzyv.com/play/dNkYp58e |
| 🎬金鹰点播 | ⚠️ PLAY_PAGE | play url not m3u8: https://hd.kuktxu.com/play/dL9vn5ve |
| 🎬猫眼资源 | ❌ PLAY_FAIL | play error: fetch failed |
| 🎬茅台资源 | ❌ PLAY_FAIL | play error: fetch failed |
| 🎬魔都动漫 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬魔都资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬如意资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬速播资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://play.xluuss.com/play/erkgjlLa |
| 🎬无尽资源 | ❌ PLAY_FAIL | m3u8 HTTP 403 |
| 🎬新浪资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://play.xluuss.com/play/aM87kV1e |
| 🎬最大资源 | ❌ PLAY_FAIL | m3u8 HTTP 403 |
| 🎬iKun资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬U酷影视 | ⚠️ PLAY_PAGE | play url not m3u8: https://ukzy.ukubf8.com/share/Isv7hzblpz |
