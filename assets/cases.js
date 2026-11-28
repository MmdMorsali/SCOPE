/* Matched outputs and unmodified normalized box coordinates. */
window.SCOPE_CASES = [
  {
    "id": "qwen",
    "editor": "Qwen-Image-Edit",
    "dataset": "GEdit-Bench",
    "task": "Subject replacement",
    "prompt": "Change the character into a male.",
    "boxes": [
      [
        175,
        200,
        380,
        729
      ]
    ],
    "featuredMethod": "scope_vtp",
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
    "prompt": "the dog is now facing the camera and dancing",
    "boxes": [
      [
        370,
        497,
        680,
        930
      ]
    ],
    "sizes": {
      "input": [
        1120,
        1440
      ],
      "scope": [
        880,
        1184
      ],
      "vanilla": [
        880,
        1184
      ],
      "regione": [
        880,
        1184
      ],
      "teacache": [
        880,
        1184
      ],
      "ras": [
        880,
        1184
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
