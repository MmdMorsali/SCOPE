/* Matched outputs and unmodified normalized box coordinates. */
window.SCOPE_CASES = [
  {
    "id": "qwen",
    "editor": "Qwen-Image-Edit",
    "dataset": "GEdit-Bench",
    "task": "Material change",
    "prompt": "Replace the computer's casing with bamboo fiber composite.",
    "boxes": [
      [
        175,
        395,
        787,
        987
      ]
    ],
    "sizes": {
      "input": [
        608,
        416
      ],
      "scope": [
        1248,
        832
      ],
      "scope_vtp": [
        1248,
        832
      ],
      "vanilla": [
        1248,
        832
      ],
      "regione": [
        1248,
        832
      ],
      "teacache": [
        1248,
        832
      ],
      "ras": [
        1248,
        832
      ]
    },
    "methods": [
      "scope",
      "scope_vtp",
      "vanilla",
      "regione",
      "teacache",
      "ras"
    ]
  },
  {
    "id": "step1x",
    "editor": "Step1X-Edit",
    "dataset": "GEdit-Bench",
    "task": "Candle lighting",
    "prompt": "Light the candle to enhance the candlelight.",
    "boxes": [
      [
        366,
        500,
        391,
        573
      ],
      [
        482,
        486,
        506,
        560
      ],
      [
        536,
        512,
        567,
        589
      ]
    ],
    "sizes": {
      "input": [
        480,
        576
      ],
      "scope": [
        928,
        1120
      ],
      "scope_vtp": [
        928,
        1120
      ],
      "vanilla": [
        928,
        1120
      ],
      "regione": [
        928,
        1120
      ],
      "teacache": [
        928,
        1120
      ],
      "ras": [
        928,
        1120
      ]
    },
    "methods": [
      "scope",
      "scope_vtp",
      "vanilla",
      "regione",
      "teacache",
      "ras"
    ]
  },
  {
    "id": "flux",
    "editor": "FLUX.1 Kontext",
    "dataset": "KontextBench",
    "task": "Local instruction",
    "prompt": "add a dog riding a bike on the dirt path",
    "boxes": [
      [
        400,
        675,
        670,
        935
      ]
    ],
    "sizes": {
      "input": [
        1440,
        1120
      ],
      "scope": [
        1184,
        880
      ],
      "vanilla": [
        1184,
        880
      ],
      "regione": [
        1184,
        880
      ],
      "teacache": [
        1184,
        880
      ],
      "ras": [
        1184,
        880
      ]
    },
    "methods": [
      "scope",
      "vanilla",
      "regione",
      "teacache",
      "ras"
    ]
  }
];
