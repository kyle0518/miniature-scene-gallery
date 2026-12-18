// Define a model once, then list its ID for each scene it has implemented.
// Every listed scene/model pair lives at scenes/<scene-id>/<model-id>/index.html.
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
      "models": [
        "astra-6-3",
        "astra-6-2",
        "sol-6-2",
        "terra-6-1",
        "sol-6-1",
        "sol-6",
        "luna-6",
        "astra-6",
        "luna-5-6",
        "dot"
      ]
    },
    {
      "id": "stargazing-studio",
      "title": "秋庭觀星畫室",
      "prompt": "autumn-stargazing-studio.zh-Hant.md",
      "defaultModel": "dot",
      "modelLabels": { "terra-6-1": "6.1 Terra Ultra" },
      "models": [
        "dot",
        "terra-6-1"
      ]
    }
  ]
};
