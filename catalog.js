// Models are defined once and may appear under multiple independent scenes.
// Only entries listed under a scene are offered in that scene's version menu.
const galleryCatalog = {
  "models": [
    {
      "id": "astra-6-3",
      "name": "6.3 Astra",
      "released": "2026-12-11"
    },
    {
      "id": "astra-6-2",
      "name": "6.2 Astra",
      "released": "2026-11-17"
    },
    {
      "id": "sol-6-2",
      "name": "6.2 Sol",
      "released": "2026-11-17"
    },
    {
      "id": "terra-6-1",
      "name": "6.1 Terra",
      "released": "2026-10-26"
    },
    {
      "id": "sol-6-1",
      "name": "6.1 Sol",
      "released": "2026-09-29"
    },
    {
      "id": "sol-6",
      "name": "6 Sol",
      "released": "2026-09-22"
    },
    {
      "id": "luna-6",
      "name": "6 Luna",
      "released": "2026-09-22"
    },
    {
      "id": "astra-6",
      "name": "6 Astra",
      "released": "2026-09-03"
    },
    {
      "id": "luna-5-6",
      "name": "5.6 Luna",
      "released": "2026-07-09"
    },
    {
      "id": "dot",
      "name": "Dot"
    }
  ],
  "scenes": [
    {
      "id": "harbor",
      "title": "太陽雨漁港",
      "prompt": "sunshower-harbor.zh-Hant.md",
      "defaultModel": "astra-6-3",
      "entries": {
        "astra-6-3": "6.3 Astra/index.html",
        "astra-6-2": "6.2 Astra/index.html",
        "sol-6-2": "6.2 Sol/index.html",
        "terra-6-1": "6.1 Terra/index.html",
        "sol-6-1": "6.1 Sol/index.html",
        "sol-6": "6 Sol/index.html",
        "luna-6": "6 Luna/index.html",
        "astra-6": "6 Astra/index.html",
        "luna-5-6": "5.6 Luna/index.html",
        "dot": "dot/index.html"
      }
    },
    {
      "id": "stargazing-studio",
      "title": "秋庭觀星畫室",
      "prompt": "autumn-stargazing-studio.zh-Hant.md",
      "defaultModel": "dot",
      "entries": {
        "dot": "scenes/stargazing-studio/dot/index.html"
      }
    }
  ]
};
