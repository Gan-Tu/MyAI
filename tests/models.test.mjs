import assert from "node:assert/strict";
import test from "node:test";
import { createReplicate } from "@ai-sdk/replicate";
import { loadTs } from "./helpers/load-ts.mjs";

const models = loadTs("src/lib/models.ts");
const { getLanguageModel } = loadTs("src/lib/language-model.ts");

test("the six picker IDs route to OpenAI Responses or Gateway with Sol as default", () => {
  assert.deepEqual(models.supportedLanguageModels, [
    "openai/gpt-6.2-sol",
    "openai/gpt-6.3-astra",
    "openai/gpt-6.1-terra",
    "openai/gpt-6-luna",
    "meta/muse-glimmer-1.5",
    "minimax/minimax-m3.1-flash",
  ]);
  assert.equal(models.defaultLanguageModel, models.supportedLanguageModels[0]);
  assert.equal(models.defaultWidgetGenerationModel, models.defaultLanguageModel);
  assert.equal(models.defaultOpenAIResponsesModel, "gpt-6.2-sol");
  assert.equal(models.defaultWidgetOpenAIResponsesModel, "gpt-6.2-sol");
  for (const id of models.supportedLanguageModels) {
    const routed = getLanguageModel(id);
    if (id.startsWith("openai/")) {
      assert.equal(routed.modelId, id.slice("openai/".length));
      assert.equal(routed.provider, "openai.responses");
    } else {
      assert.equal(routed, id);
    }
  }
});

test("Pixel Crafter resolves names and IDs and preserves all seven styles", () => {
  const images = models.supportedImageModels;
  assert.equal(models.defaultImageModel, "Google Nano Banana 3");
  assert.equal(images[0].displayName, models.defaultImageModel);
  assert.deepEqual(images.slice(4).map((item) => item.displayName), [
    "Stickers", "Emoji", "Watercolor", "Signature Design", "Cartoon iRobot",
    "Priapus God Cartoon", "Otake Cartoon Wolf",
  ]);
  for (const item of images) {
    assert.equal(models.getImageModelMetadata(item.model), item);
    assert.equal(models.getImageModelMetadata(item.displayName), item);
  }
  assert.equal(models.getImageModelMetadata("Google Nano Banana Pro"), null);
  assert.deepEqual(models.getImageOptions(images[8], { mode: "fast" }), {});
});

test("the image route sends model-specific Replicate inputs and saves the detected format", async () => {
  const predictions = [];
  const files = [];
  const replicate = createReplicate({
    apiToken: "test",
    fetch: async (url, init) => {
      if (init.method === "POST") {
        predictions.push([String(url), JSON.parse(init.body).input]);
        return Response.json({
          status: "succeeded",
          output: "https://api.replicate.com/mock.jpg",
          urls: { get: "https://api.replicate.com/mock" },
        });
      }
      return new Response(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]));
    },
  });
  const { POST } = loadTs("src/app/api/pixels/route.ts", {
    "@ai-sdk/replicate": { replicate },
    "@/lib/redis": { checkRateLimit: async () => ({ passed: true }) },
    "@neondatabase/serverless": { neon: () => async () => {} },
    "@vercel/blob": {
      put: async (path) => {
        files.push(path);
        return { url: path, contentType: "image/jpeg" };
      },
    },
  });
  const cases = [
    ["google/nano-banana-3", { resolution: "1K", output_format: "png", transparent_background: true }],
    ["openai/gpt-image-2.6-sunburst", { quality: "medium", number_of_images: 1, output_format: "png" }],
    ["black-forest-labs/flux-3.1-image", { resolution: "1MP", mode: "fast", output_format: "png" }],
    ["recraft-ai/recraft-v4.1", {}],
  ];
  for (const [index, [id, expected]] of cases.entries()) {
    const response = await POST(new Request("https://example.com/api/pixels", {
      method: "POST",
      body: JSON.stringify({
        prompt: "A tree",
        userId: "test",
        modelName: models.supportedImageModels[index].displayName,
        options: {
          aspect_ratio: "16:9", output_format: "png", mode: "fast",
          transparent_background: true, resolution: "8K", number_of_images: 10,
        },
      }),
    }));
    assert.equal(response.status, 200);
    assert.match(files[index], /\.jpg$/);
    assert.deepEqual(predictions[index], [
      `https://api.replicate.com/v1/models/${id}/predictions`,
      { prompt: "A tree", aspect_ratio: "16:9", num_outputs: 1, ...expected },
    ]);
  }
});
