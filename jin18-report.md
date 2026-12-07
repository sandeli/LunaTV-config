# jin18 深度检测报告（接口 + 播放）

- 时间：2026-12-07 13:34 CST
- 总数：28，结果：OK 5 / API_FAIL 7 / PLAY_FAIL 6 / PLAY_PAGE 10
- 判定：OK = 列表、详情、m3u8、分片全通；API_FAIL = 接口层失败；PLAY_FAIL = 接口活但播不了；PLAY_PAGE = 播放地址是网页链接（非直链 m3u8），靠客户端解析播放，不算故障，仅提示；NO_PLAY_URL = 详情里没有播放地址。

| 源 | 结论 | 说明 |
|---|---|---|
| 🎬-爱奇艺- | ✅ OK | list+detail+m3u8+segment ok |
| 🎬360 资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬艾旦影视 | ❌ API_FAIL | list HTTP 404 |
| 🎬百度云zy | ❌ API_FAIL | list HTTP 404 |
| 🎬暴风资源 | ❌ PLAY_FAIL | m3u8 HTTP 404 |
| 🎬电影天堂 | ⚠️ PLAY_PAGE | play url not m3u8: https://play.dyttzyv.com/share/6c5226a2f95f24ed182a70dddd0523fe |
| 🎬豆瓣资源 | ❌ API_FAIL | list error: fetch failed |
| 🎬非凡资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://super.ffzy-online6.com/share/344f7ef63191c90344c8ab3db8200d5d |
| 🎬光速资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://v.gsuus.com/play/elYxOKJa |
| 🎬豪华资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://play.hhuus.com/play/en5Gv04d |
| 🎬红牛资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://hn.bfvvs.com/play/ejRAojWe |
| 🎬极速资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://vv.jisuzyv.com/play/wdLWP2wb |
| 🎬金鹰点播 | ⚠️ PLAY_PAGE | play url not m3u8: https://hd.kuktxu.com/play/bo2AxwXa |
| 🎬量子资源 | ❌ API_FAIL | list error: fetch failed |
| 🎬猫眼资源 | ❌ PLAY_FAIL | play error: fetch failed |
| 🎬茅台资源 | ❌ PLAY_FAIL | play error: fetch failed |
| 🎬魔都动漫 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬魔都资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬飘零资源 | ❌ API_FAIL | list HTTP 403 |
| 🎬如意资源 | ❌ PLAY_FAIL | m3u8 HTTP 403 |
| 🎬速播资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://play.xluuss.com/play/elY8qlla |
| 🎬旺旺资源 | ❌ API_FAIL | list error: Unexpected token '<', "<!DOCTYPE "... is not valid JSON |
| 🎬卧龙资源 | ❌ API_FAIL | list error: Unexpected token '<', "<!-- 82688"... is not valid JSON |
| 🎬无尽资源 | ❌ PLAY_FAIL | m3u8 HTTP 403 |
| 🎬新浪资源 | ⚠️ PLAY_PAGE | play url not m3u8: https://play.xluuss.com/play/elY8qlla |
| 🎬最大资源 | ❌ PLAY_FAIL | m3u8 HTTP 403 |
| 🎬iKun资源 | ✅ OK | list+detail+m3u8+segment ok |
| 🎬U酷影视 | ⚠️ PLAY_PAGE | play url not m3u8: https://ukzy.ukubf3.com/share/bA6eZ8fuLK |
