# 微縮場景展廳 · Miniature Scene Gallery

**[開啟展示](https://kyle0518.github.io/miniature-scene-gallery/)**

先選場景，再選模型。可拖曳旋轉視角、用滾輪縮放，並下載目前場景的提示詞或把作品單獨開在新分頁。

| 場景 | 展示 | 繁中提示詞 |
| --- | --- | --- |
| 太陽雨漁港 | 原有 10 個版本，含 Dot | [太陽雨中的小漁港堤岸](prompts/sunshower-harbor.zh-Hant.md) |
| 秋庭觀星畫室 | [Dot 單一 HTML（17 個觀景點、90 秒巡覽）](https://kyle0518.github.io/miniature-scene-gallery/?v=2531a48#stargazing-studio/dot) | [秋日神社旁的觀星畫室](prompts/autumn-stargazing-studio.zh-Hant.md) |
| 臨海天橋 | 題面已收錄，尚無展示版本 | [藍調時刻的臨海天橋](prompts/blue-hour-coastal-footbridge.zh-Hant.md) |
| 山腳商店街 | 僅有題面，尚無互動展示 | [雨剛停的山腳商店街](prompts/after-rain-foothill-shopping-street.zh-Hant.md) |
| 朱簾喫茶（日式巷弄咖啡館） | 只收錄題面，尚無互動展示 | [朱簾喫茶](prompts/alley-kissaten.zh-Hant.md) |

## 在本機開啟

在專案根目錄執行 `python3 -m http.server 8000`，再開啟 [本機展示](http://localhost:8000/)。GitHub Pages 使用同一份靜態檔案，不需要另外部署後端。太陽雨漁港的既有版本可點一下場景後使用 **Space** 自動導覽、**Home** 回到預設視角（依版本支援）。

## 目錄結構

```text
scenes/
├── harbor/                  # 太陽雨漁港
│   ├── astra-6-3/index.html
│   ├── sol-6-2/index.html
│   └── dot/index.html        # 其他版本同樣各有一個資料夾
└── stargazing-studio/        # 秋庭觀星畫室
    └── dot/index.html
prompts/                      # 每個場景共用的繁中提示詞
vendor/                       # 可跨作品共用的第三方函式庫
catalog.js                    # 場景與模型索引
```

[瀏覽全部作品](scenes/)。

## 新增場景或模型

所有作品以 **場景 × 模型** 登錄。同一模型可以展示多個場景；同一場景下各模型的作品分開放置，共用一份題面。

1. 新作品放在 `scenes/<scene-id>/<model-id>/index.html`，同目錄放作品的 JS、CSS 與資產。各版本的附屬檔案留在自己的資料夾；確定共用的函式庫才放在 `vendor/`。
2. 新場景在 [`prompts/`](prompts/) 新增繁中 Markdown 題面，附上來源和授權。如果只為既有場景新增一個模型，不必複製題面。
3. 在 [`catalog.js`](catalog.js) 登錄模型與場景。在該場景的 `models` 中列出已完成的模型 ID；模型已存在就沿用原 ID。不需另外填作品路徑。設定 `defaultModel` 決定該場景的預設版本。
4. 執行 `node --test tests/catalog.test.cjs` 檢查配置。展示頁會自動依目錄列出新作品，不用修改介面。

分享連結用 `#<scene-id>/<model-id>`，例如 `#harbor/sol-6-2`、`#stargazing-studio/dot`。舊漁港錨點（例如 `#dot`、`#astra-6-3`）仍可開啟。在目前的 GitHub Pages 站址下，舊漁港資料夾的作品直連，也會由相容頁轉至新位置；請勿更改既有 ID。

太陽雨漁港與秋庭觀星畫室題面出自 [AI All-Round Bench](https://github.com/Wendystar0628/AI-All-Round-Bench)，依 [MIT 授權](prompts/LICENSE) 收錄。

山腳商店街以懷舊水彩刻畫雨停後的街面、店屋內外、山坡與三個觀景點。

朱簾喫茶以漫畫式平塗和朱紅點色描繪日式巷弄咖啡館，逐項規範門面、室內陳設、材質、動效與運鏡。
