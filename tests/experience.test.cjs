const { test } = require("node:test");
const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");
const vm = require("node:vm");
const compiled = ts.transpileModule(
  fs.readFileSync("components/experience/config.ts", "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS } },
).outputText;
const exportsObject = {};
vm.runInNewContext(compiled, { exports: exportsObject, Math });
const { scenePose } = exportsObject;
test("timeline is bounded, deterministic and reversible at boundaries", () => {
  assert.equal(scenePose(-1).lid, 0);
  assert.equal(scenePose(0.15).lid, 0);
  assert.equal(scenePose(0.65).lid, -1.95);
  assert.equal(scenePose(2).stage, 4);
  const values = [0, 0.15, 0.25, 0.35, 0.5, 0.65, 0.75, 0.85, 1];
  const first = values.map((p) => JSON.stringify(scenePose(p)));
  const backwards = [...values]
    .reverse()
    .map((p) => JSON.stringify(scenePose(p)))
    .reverse();
  assert.deepEqual(backwards, first);
  for (let i = 1; i <= 100; i++) {
    const a = scenePose((i - 1) / 100),
      b = scenePose(i / 100);
    assert.ok(b.lid <= a.lid);
    assert.ok(b.jewelY >= a.jewelY);
    assert.ok(Math.abs(b.lid - a.lid) < 0.08);
  }
});

test("exported GLB retains the hinge hierarchy and PBR surface maps", () => {
  const bytes = fs.readFileSync("public/models/platun-unboxing-study.glb");
  assert.equal(bytes.toString("ascii", 0, 4), "glTF");
  assert.equal(bytes.readUInt32LE(4), 2);
  assert.equal(bytes.readUInt32LE(8), bytes.length);
  const gltf = JSON.parse(
    bytes.toString("utf8", 20, 20 + bytes.readUInt32LE(12)),
  );
  for (const name of [
    "BoxBase",
    "BoxLid",
    "BoxHinge",
    "VelvetInterior",
    "JewelrySupport",
    "BrandLogo",
    "JewelryModel",
  ])
    assert.ok(
      gltf.nodes.some((node) => node.name === name),
      `Missing ${name}`,
    );
  const lid = gltf.nodes.find((node) => node.name === "BoxLid");
  assert.deepEqual(lid.translation ?? lid.matrix.slice(12, 15), [0, 0.96, -1.175]);
  assert.ok(
    lid.children.includes(
      gltf.nodes.findIndex((node) => node.name === "BrandLogo"),
    ),
  );
  assert.ok(
    gltf.materials.some(
      (m) => m.normalTexture && m.pbrMetallicRoughness.metallicRoughnessTexture,
    ),
  );
  assert.ok(
    gltf.materials.some(
      (m) =>
        m.extensions?.KHR_materials_transmission &&
        m.extensions?.KHR_materials_ior,
    ),
  );
});
