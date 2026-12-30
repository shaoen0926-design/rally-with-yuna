# RALLY with YUNA ｜ 雙打練習室 · 24 課

[開啟練習室](https://shaoen0926-design.github.io/rally-with-yuna/) · [互動羽球場](https://shaoen0926-design.github.io/rally-with-yuna/#court) · [接殺防守](https://shaoen0926-design.github.io/rally-with-yuna/#defence)

## 開始練習

從首頁進入「技巧圖鑑」。想看正手長球或切球，點右後場。想看反手平抽或接殺防守，點左中場。球場左上方「全部 24 課」可以篩選課程和進度，教學頁上方的清單圖示也能直接換課。

- 13 課採用 Yuna 的動作分解插畫，11 課用四人俯視圖呈現站位與球路。每課 4 步，含錯誤對照、真人教學和 3 組跟練。
- 點步驟或使用上一格、下一格。按播放時可以選 1×、0.5×、0.25×。慢放會延長每格的停留時間。可選循環播放。
- 點圖上步驟編號旁的「＋」，檢視握拍、腳步或全身。球路比較可切換 8 種球。圖中肢體與球拍角度是平面示意，球路曲線用於辨認落點差異。細節請搭配真人示範，不宜當成精密動作量測。
- 戰術課的「提示」切換球路，「走位」在第 2 至 4 步比較己方與前一步的位置。示範的是特定回合，實際補位仍取決於回球品質與搭檔。
- 「影音教室」收錄 40 支 YouTube 影片，可依分類、講者和關鍵字搜尋。配合教學的影片可在課程內直接找到。
- 搭檔慣用手和前後分工可在首頁「設定搭檔」調整。10 分鐘輪轉課、自訂倒數、收藏、上次學習課程與跟練進度都在本機管理。計時期間點「練習」可返回計時視窗。
- 深淺色、收藏和跟練進度儲存在目前瀏覽器中，不同裝置、單檔版與網站版不會自動同步。

## 課程分布

| 場區 | 課程 |
| --- | --- |
| 左前場 | 反手挑球、網前封球、上網步法 |
| 右前場 | 正手放網、正手挑球、網前預判 |
| 左中場 | 反手平抽、接殺防守、擋網跟進 |
| 右中場 | 正手平抽、正反手換握、平抽輪轉 |
| 左後場 | 反手長球、後場補位、前後輪轉 |
| 右後場 | 正手長球、正手殺球、正手切球 |
| 雙打專題 | 短發落點、接發選線、第三拍銜接、中路分工、攻守轉換、左右手輪搭 |

## 教學參照

- 高遠球、切球及基本步法依 [BWF Shuttle Time 教學手冊](https://badminton.gr/wp-content/uploads/2025/11/Shuttle-Time-Manual.pdf#page=73) 整理，另搭配原有教學片單。
- 反手平抽與換握可核對 Badminton Insight 的[反手平抽分解](https://badminton-insight.com/how-to-hit-a-backhand-drive-in-badminton/)與[四種握拍圖解](https://badminton-insight.com/the-4-grips-in-badminton/)。
- 低位防守配合 [Sikana 接殺示範](https://www.sikana.tv/en/sport/badminton/how-to-defend-a-smash)與課內雙打防守影片。
- 雙打發球區可核對 [BWF 羽球規則第 9、11 條](https://system.bwfbadminton.com/documents/folder_1_81/Statutes/CHAPTER-4---RULES-OF-THE-GAME/SECTION%204.1-%20Laws%20of%20Badminton.pdf)。

## 加入手機主畫面

請用手機開啟練習室，或掃描下方的 QR Code。iPhone 請用 Safari 點「分享」→「加入主畫面」，若有「打開為網頁 App」請開啟，最後點「加入」。Android 請在 Chrome 的「⋮」選單選「安裝並建立捷徑」→「安裝」，或「加到主畫面」。

<img src="img/qr.png" width="180" alt="手機開啟練習室">

第一次從主畫面開啟時，請保持連網。點首頁右上角的分享圖示，確認顯示「離線教材已就緒」。

網頁版快取後可離線瀏覽內建教學、戰術和計時。YouTube、延伸文章與部分裝置語音需要連網。外部影片由原作者管理，可用性可能隨時間改變。

## 專案檔案

- index.html 定義頁面結構與主要按鈕。
- rally.css 控制深淺色、球場和響應式版面。
- rally.js 包含場區對應、練習卡、影片資料、四步示範、搭檔站位與訓練計時。
- manifest.webmanifest、sw.js 與 img 中的圖示負責安裝和離線快取。每次更新靜態檔案時，也請更新 sw.js 的 version 值。
- img/yuna.webp 是首頁和球場共用的透明人物。img 的 ready、impact、drive、front、guard、net、over 等 WebP 檔是動作底圖，搭配頁面中的向量球拍呈現。圖示與標誌沿用原先設計稿的局部圖案。

