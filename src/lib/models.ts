// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import type { ImageModelMetadata, ImageModelParameter } from "@/lib/types";
import { fal } from '@ai-sdk/fal';
import { replicate } from '@ai-sdk/replicate';

export const defaultOpenAIResponsesModel = 'gpt-6.2-sol';
export const defaultLanguageModel = `openai/${defaultOpenAIResponsesModel}`;
export const defaultWidgetOpenAIResponsesModel = defaultOpenAIResponsesModel;
export const defaultWidgetGenerationModel = `openai/${defaultWidgetOpenAIResponsesModel}`;

export const languageModelOptions = [
  { id: defaultLanguageModel, displayName: 'GPT-6.2 Sol' },
  { id: 'openai/gpt-6.3-astra', displayName: 'GPT-6.3 Astra' },
  { id: 'openai/gpt-6.1-terra', displayName: 'GPT-6.1 Terra' },
  { id: 'openai/gpt-6-luna', displayName: 'GPT-6 Luna' },
  { id: 'meta/muse-glimmer-1.5', displayName: 'Meta Muse Glimmer 1.5' },
  { id: 'minimax/minimax-m3.1-flash', displayName: 'MiniMax M3.1 Flash' },
];

export const supportedLanguageModels = languageModelOptions.map(({ id }) => id);

export const defaultImageModel = 'Google Nano Banana 3';

export const supportedImageModels: ImageModelMetadata[] = [
  {
    displayName: defaultImageModel,
    provider: 'replicate',
    model: 'google/nano-banana-3',
    creditsCost: 4,
    aspectRatio: ['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9'],
    defaultParameters: { resolution: '1K', output_format: 'png' },
    parameters: [{ name: 'transparent_background', default: false }],
  },
  {
    displayName: 'OpenAI GPT Image 2.6 Sunburst',
    provider: 'replicate',
    model: 'openai/gpt-image-2.6-sunburst',
    creditsCost: 10,
    aspectRatio: ['1:1', '3:2', '2:3', '4:3', '3:4', '16:9', '9:16'],
    defaultParameters: { quality: 'medium', number_of_images: 1 },
    parameters: [{ name: 'output_format', options: ['webp', 'png'] }],
  },
  {
    displayName: 'FLUX 3.1 Image',
    provider: 'replicate',
    model: 'black-forest-labs/flux-3.1-image',
    creditsCost: 3,
    aspectRatio: ['1:1', '21:9', '2:1', '16:9', '3:2', '7:5', '4:3', '5:4', '4:5', '3:4', '5:7', '2:3', '9:16', '1:2', '9:21'],
    defaultParameters: { resolution: '1MP' },
    parameters: [
      { name: 'mode', options: ['quality', 'fast'] },
      { name: 'output_format', options: ['webp', 'jpg', 'png'] },
    ],
  },
  {
    displayName: 'Recraft V4.1',
    provider: 'replicate',
    model: 'recraft-ai/recraft-v4.1',
    creditsCost: 4,
    aspectRatio: ['1:1', '4:3', '3:4', '3:2', '2:3', '16:9', '9:16', '1:2', '2:1', '14:10', '10:14', '4:5', '5:4', '6:10'],
  },
  {
    displayName: 'Stickers',
    provider: "replicate",
    model: 'fofr/sticker-maker:4acb778eb059772225ec213948f0660867b2e03f277448f18cf1800b96a65a1a',
    creditsCost: 1,
    parameters: [
      {
        name: "output_format",
        options: ['png']
      }
    ]
  },
  {
    displayName: 'Emoji',
    provider: "replicate",
    model: 'fpsorg/emoji:2489b7892129c47ec8590fd3e86270b8804f2ff07faeae8c306342fad2f48df6',
    creditsCost: 1,
    aspectRatio: ['1:1', '16:9', '21:9', '3:2', '2:3', '4:5', '5:4', '3:4', '4:3', '9:16', '9:21'],
    parameters: [
      {
        name: "output_format",
        options: ['jpg', 'png']
      }
    ]
  },
  {
    displayName: 'Watercolor',
    provider: "replicate",
    model: 'lucataco/flux-watercolor:846d1eb37059ed2ed268ff8dd4aa1531487fcdc3425a7a44c2a0a10723ef8383',
    creditsCost: 5,
    promptSuffix: ' in the style of TOK',
    aspectRatio: ['1:1', '16:9', '21:9', '3:2', '2:3', '4:5', '5:4', '3:4', '4:3', '9:16', '9:21'],
    parameters: [
      {
        name: "output_format",
        options: ['png', 'jpg']
      }
    ]
  },
  {
    displayName: 'Signature Design',
    provider: "fal",
    model: 'fal-ai/flux-lora',
    promptPrefix: "AISIGNATURE, thin stroke, curly, black stylish calligraphy on white background, handwritten signature: ",
    descriptionPlaceholder: "Enter your name first, then followed with optional description like your profession.",
    creditsCost: 5,
    parameters: [
      {
        name: "output_format",
        options: ['jpeg', 'png']
      }
    ],
    defaultParameters: {
      "loras": [
        {
          "path": "https://v3.fal.media/files/lion/OySNH55STXpyppPXSWNH8_pytorch_lora_weights.safetensors",
          "scale": 1
        }
      ],
      "guidance_scale": 5,
      "num_inference_steps": 50,
      "enable_safety_checker": false
    }
  },
  {
    displayName: 'Cartoon iRobot',
    provider: "replicate",
    model: 'gan-tu/flux-cartoon-irobot:ad185cf288be3a9fdff1b2f4e82fd39e345c6dbc92493f8ddfad3973f97fd79f',
    promptPrefix: "Cartoon IROBOT ",
    creditsCost: 5,
    parameters: []
  },
  {
    displayName: 'Priapus God Cartoon',
    provider: "replicate",
    model: 'gan-tu/flux-priapus-cartoon:7a836d9f4003f20bd2fda5e5395a1afc1fcbf03efb5ac9bdbdb9a640fe55cb33',
    promptPrefix: "A photo of a cartoon muscular man PRIAPUS, ",
    creditsCost: 5,
    parameters: []
  },
  {
    displayName: 'Otake Cartoon Wolf',
    provider: "replicate",
    model: 'gan-tu/flux-otake-cartoon:088e3fb59c4814c0928d359e30ad212887be25ed6cf47050bdab3d9581d023b0',
    promptPrefix: "A cartoon wolf OTAKE with orange fur, ",
    creditsCost: 5,
    parameters: []
  },
];

export function getImageModelMetadata(model: string): ImageModelMetadata | null {
  return supportedImageModels.find(
    (item) => item.displayName === model || item.model === model,
  ) ?? null;
}

export function getImageParameters(model: ImageModelMetadata): ImageModelParameter[] {
  const parameters = model.parameters ?? [];
  return model.aspectRatio?.length
    ? [{ name: 'aspect_ratio', options: model.aspectRatio }, ...parameters]
    : parameters;
}

// Only accept controls offered for this model. Fixed generation settings stay server-side.
export function getImageOptions(model: ImageModelMetadata, values: Record<string, unknown>) {
  const options: Record<string, string | boolean> = {};
  for (const parameter of getImageParameters(model)) {
    const value = values[parameter.name];
    if ('options' in parameter) {
      options[parameter.name] = typeof value === 'string' && parameter.options.includes(value)
        ? value
        : parameter.options[0];
    } else {
      options[parameter.name] = typeof value === 'boolean' ? value : parameter.default;
    }
  }
  return options;
}

export const getImageModel = (model: string) => {
  if (!model) {
    throw new Error("Missing model string");
  }
  const metadata = getImageModelMetadata(model);
  if (!metadata) {
    throw Error(`Unsupported model: ${model}`)
  }
  if (metadata.provider == "replicate") {
    return replicate.image(metadata.model)
  } else if (metadata.provider == "fal") {
    return fal.image(metadata.model);
  }
  throw Error(`Unsupported model: ${model}`)
}
