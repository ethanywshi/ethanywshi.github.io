"use strict";

const scenes = [
  {"id": "voxel-town", "name": "Funicular Town", "credit": "Codex · DeepSeek-V4.1-Flash", "vq": "0.752", "rc": "0.884", "image": "assets/renders/voxel-town.png", "runtime": "Three.js", "file": "voxel-town.html", "task": "voxel_terraced_funicular_town_0013--task-000"},
  {"id": "tellurium", "name": "Tellurium", "credit": "Codex · GPT-6 Astra", "vq": "0.800", "rc": "1.000", "image": "assets/renders/tellurium.png", "runtime": "Three.js", "file": "tellurium.html", "task": "orrery_and_planetary_mechanisms_0023--task-000"},
  {"id": "aether-foundry", "name": "Aether Foundry", "task": "enchanted_armory_and_forge_0022--task-000", "credit": "Codex · GPT-6 Astra", "vq": "0.686", "rc": "0.687", "image": "assets/renders/aether-foundry.png", "runtime": "Three.js", "file": "aether-foundry.html"},
  {"id": "strata", "name": "Floating Islands", "credit": "OpenClaw · GPT-6 Astra", "vq": "0.764", "rc": "1.000", "image": "assets/renders/strata.png", "runtime": "Three.js", "file": "strata.html", "task": "voxel_floating_archipelago_0008--task-000"},
  {"id": "puppet-theatre", "name": "Puppet Theatre", "credit": "Codex · GPT-6 Astra", "vq": "0.764", "rc": "0.948", "image": "assets/renders/puppet-theatre.png", "runtime": "Three.js", "file": "puppet-theatre.html", "task": "travelling_puppet_theatre_mid_change_0020--task-000"},
  {"id": "tidal-ferry", "name": "Tidal Ferry Landing", "task": "tidal_ferry_landings_0002--task-000", "credit": "OpenCode · DeepSeek-V4.1-Flash", "vq": "0.700", "rc": "0.849", "image": "assets/renders/tidal-ferry.png", "runtime": "Three.js", "file": "tidal-ferry.html"},
  {"id": "folding-desk", "name": "Articulated Desk", "task": "transforming_furniture_mechanisms_0003--task-000", "credit": "Codex · GPT-6 Astra", "vq": "0.788", "rc": "0.870", "image": "assets/renders/folding-desk.png", "runtime": "Three.js", "file": "folding-desk.html"},
  {"id": "pocket-forest", "name": "Pocket Forest", "task": "pocket_forest_cemetery_0024--task-000", "credit": "Codex · GPT-6 Astra", "vq": "0.584", "rc": "0.529", "image": "assets/renders/pocket-forest.png", "runtime": "Three.js", "file": "pocket-forest.html"},
  {"id": "parcel-hall", "name": "Parcel Sorting Hall", "task": "peak_shift_parcel_hall_0006--task-000", "credit": "Codex · GPT-6 Astra", "vq": "0.640", "rc": "0.484", "image": "assets/renders/parcel-hall.png", "runtime": "Three.js", "file": "parcel-hall.html"},
  {"id": "blade-foundry", "name": "Blade Foundry", "credit": "OpenClaw · GPT-6 Astra", "vq": "0.788", "rc": "0.973", "image": "assets/renders/blade-foundry.png", "runtime": "Three.js", "file": "task_21_openclaw_astra.html", "task": "metalwork_transformation_states_0020--task-000"},
  {"id": "terraced-garden", "name": "Terraced Garden", "task": "urban_pocket_parks_and_stepped_plazas_0002--task-000", "credit": "Codex · GPT-6 Astra", "vq": "0.740", "rc": "0.962", "image": "assets/renders/terraced-garden.png", "runtime": "Three.js", "file": "terraced-garden.html"},
  {"id": "cargo-street", "name": "Cargo Bike Exchange", "task": "cargo_bike_curb_exchange_0006--task-000", "credit": "Codex · GPT-6 Astra", "vq": "0.704", "rc": "0.885", "image": "assets/renders/cargo-street.png", "runtime": "Three.js", "file": "cargo-street.html"},
];

const featuredRenders = [
  {"id": "baroque-cutaway", "name": "Baroque Cutaway", "credit": "Codex · GPT-6 Astra", "vq": "0.788", "rc": "1.000", "image": "assets/renders/baroque-cutaway.png", "runtime": "Blender", "file": "baroque-cutaway.py", "task": "baroque_ceiling_cutaway_0004--task-001", "layout": "lead"},
  {"id": "lighting-rig", "name": "Lighting Rig", "credit": "Codex · GPT-5.6 Sol", "vq": "0.748", "rc": "0.968", "image": "assets/renders/lighting-rig.png", "runtime": "Blender", "file": "task_19_codex_sol.py", "task": "theatrical_lighting_rig_in_operation_0019--task-001"},
  {"id": "cubist-still-life", "name": "Cubist Still Life", "task": "cubist_still_life_decomposition_0002--task-001", "credit": "Codex · GPT-6 Astra", "vq": "0.672", "rc": "0.896", "image": "assets/renders/cubist-still-life.png", "runtime": "Blender", "file": "cubist-still-life.py"},
  {"id": "voxel-town", "name": "Funicular Town", "credit": "Codex · DeepSeek-V4.1-Flash", "vq": "0.752", "rc": "0.884", "image": "assets/renders/voxel-town.png", "runtime": "Three.js", "file": "voxel-town.html", "task": "voxel_terraced_funicular_town_0013--task-000", "layout": "lead"},
  {"id": "peat-bog-cutaway", "name": "Peat Bog Cutaway", "task": "peat_bog_water_table_cutaway_0021--task-001", "credit": "Codex · DeepSeek-V4.1-Flash", "vq": "0.676", "rc": "0.806", "image": "assets/renders/peat-bog-cutaway.png", "runtime": "Blender", "file": "peat-bog-cutaway.py"},
  {"id": "market-blender", "name": "Market at Dusk", "credit": "Codex · GPT-6 Astra", "vq": "0.796", "rc": "0.866", "image": "assets/renders/market-blender.png", "runtime": "Blender", "file": "market-blender.py", "task": "night_market_infrastructure_0004--task-001"},
  {"id": "enchanted-forge", "name": "Enchanted Forge", "credit": "OpenClaw · GPT-6 Astra", "vq": "0.776", "rc": "0.894", "image": "assets/renders/enchanted-forge.png", "runtime": "Blender", "file": "task_13_openclaw_astra.py", "task": "enchanted_armory_and_forge_0022--task-001"},
  {"id": "concourse-blender", "name": "Transit Cutaway", "credit": "OpenClaw · GPT-6 Astra", "vq": "0.800", "rc": "0.952", "image": "assets/renders/concourse-blender.png", "runtime": "Blender", "file": "task_30_openclaw_astra.py", "task": "underground_transit_concourse_0009--task-001"},
  {"id": "giant-playground", "name": "Giant Furniture Playground", "task": "giant_furniture_playground_0009--task-000", "credit": "Codex · GPT-5.6 Sol", "vq": "0.672", "rc": "0.761", "image": "assets/renders/giant-playground.png", "runtime": "Blender", "file": "giant-playground.py", "layout": "feature"},
  {"id": "mycelium-pavilion", "name": "Mycelium Pavilion", "task": "mycelium_harvest_pavilion_0023--task-000", "credit": "Codex · GPT-6 Astra", "vq": "0.608", "rc": "0.860", "image": "assets/renders/mycelium-pavilion.png", "runtime": "Three.js", "file": "mycelium-pavilion.html"},
  {"id": "puppet-triage", "name": "Puppet Triage Clinic", "task": "stop_motion_puppet_triage_clinic_0013--task-001", "credit": "Codex · GPT-6 Astra", "vq": "0.676", "rc": "0.963", "image": "assets/renders/puppet-triage.png", "runtime": "Blender", "file": "puppet-triage.py"},
  {"id": "courtyard-garden", "name": "Courtyard Garden", "task": "memory_care_garden_loop_0017--task-000", "credit": "OpenCode · Gemini 3.7 Flash", "vq": "0.612", "rc": "0.440", "image": "assets/renders/courtyard-garden.png", "runtime": "Three.js", "file": "courtyard-garden.html", "layout": "wide"},
  {"id": "voxel-ferry-pier", "name": "Voxel Ferry Pier", "task": "voxel_tidal_ferry_pier_0015--task-000", "credit": "OpenClaw · DeepSeek-V4.1-Flash", "vq": "0.704", "rc": "0.864", "image": "assets/renders/voxel-ferry-pier.png", "runtime": "Three.js", "file": "voxel-ferry-pier.html"},
  {"id": "suspended-gallery", "name": "Suspended Gallery", "task": "suspended_installation_gallery_0007--task-001", "credit": "Codex · DeepSeek-V4.1-Flash", "vq": "0.634", "rc": "0.934", "image": "assets/renders/suspended-gallery.png", "runtime": "Blender", "file": "task_28_codex_deepseek.py"},
];

const sceneImage = document.querySelector("#scene-image");
const sceneStage = document.querySelector(".stage");
const sceneFrame = document.querySelector("#scene-live");
const playButton = document.querySelector("#show-live");
const stopButton = document.querySelector("#stop-live");
const demoStatus = document.querySelector("#demo-status");
const sourceDialog = document.querySelector("#source-dialog");
const sourceCode = document.querySelector("#source-code");
const { mediaDir = "showcase", brandDir = "vendor/model-logos" } = document.documentElement.dataset;
const showcaseData = JSON.parse(document.querySelector("#factory-data")?.textContent || "{}");
if (location.protocol === "file:" && typeof FontFace === "function") {
  for (const { family, weight, encoded } of showcaseData.fonts ?? []) {
    const url = "url(data:font/woff2;base64," + encoded + ")";
    document.fonts.add(new FontFace(family, url, { weight, display: "swap" }));
  }
}
let activeScene = scenes[0];
let liveRequest;
let liveTimer;
let liveId = 0;

function scoreLine(scene) {
  return `VQ ${scene.vq} · RC ${scene.rc}`;
}

const renderDialog = document.querySelector("#render-dialog");
const renderImage = document.querySelector("#render-image");
const renderSourceButton = document.querySelector("#render-source");
const renderPlayButton = document.querySelector("#render-play");
let previewedScene;
function openRender(scene) {
  previewedScene = scene;
  renderPlayButton.hidden = !scenes.some(playable => playable.id === scene.id);
  document.querySelector("#render-name").textContent = scene.name;
  renderImage.alt = scene.name;
  renderImage.src = scene.image;
  document.querySelector("#render-credit").textContent = `${scene.runtime} · ${scene.credit} · ${scoreLine(scene)}`;
  renderDialog.showModal();
}

function sceneThumbnail(scene, imagePath = `${mediaDir}/${scene.id}.webp`) {
  const image = new Image();
  image.src = imagePath;
  image.alt = "";
  return image;
}

const gallery = document.querySelector("#factory-wall");
for (const scene of featuredRenders) {
  const tile = document.createElement("button");
  tile.type = "button";
  tile.className = "wall-tile";
  tile.dataset.work = scene.id;
  if (scene.layout) tile.dataset.layout = scene.layout;
  tile.setAttribute("aria-label", `View ${scene.name} render`);
  const title = document.createElement("span");
  title.textContent = scene.name;
  const featured = scene.layout === "lead" || scene.layout === "feature";
  tile.append(sceneThumbnail(scene, featured ? scene.image : undefined), title);
  tile.addEventListener("click", () => openRender(scene));
  gallery.append(tile);
}
document.querySelector("#show-render").addEventListener("click", () => openRender(activeScene));

function stopDemo() {
  clearTimeout(liveTimer);
  liveRequest = undefined;
  sceneFrame.removeAttribute("srcdoc");
  sceneFrame.hidden = true;
  sceneImage.hidden = false;
  playButton.hidden = false;
  playButton.disabled = false;
  stopButton.hidden = true;
  playButton.textContent = "▶ Play demo";
  demoStatus.textContent = "";
}

const sceneRail = document.querySelector("#scene-rail");
for (const scene of scenes) {
  const tile = document.createElement("button");
  tile.type = "button";
  tile.className = "scene-tile";
  tile.dataset.scene = scene.id;
  tile.setAttribute("aria-pressed", String(scene === activeScene));
  const poster = sceneThumbnail(scene);
  poster.loading = "lazy";
  const title = document.createElement("span");
  title.className = "tile-title";
  title.textContent = scene.name;
  const scores = document.createElement("span");
  scores.className = "tile-score";
  scores.textContent = scoreLine(scene);
  tile.append(poster, title, scores);
  tile.addEventListener("click", event => {
    stopDemo();
    activeScene = scene;
    for (const button of sceneRail.children) {
      button.setAttribute("aria-pressed", String(button === tile));
    }
    sceneImage.src = scene.image;
    sceneImage.alt = scene.name;
    sceneStage.dataset.world = scene.id;
    document.querySelector("#scene-name").textContent = scene.name;
    document.querySelector("#scene-credit").textContent = `Three.js · ${scene.credit}`;
    document.querySelector("#scene-scores").textContent = scoreLine(scene);
    if (event.detail && matchMedia("(max-width: 910px)").matches) {
      document.querySelector(".demo-viewport").scrollIntoView({ block: "start" });
    }
  });
  sceneRail.append(tile);
}

stopButton.addEventListener("click", () => {
  stopDemo();
  playButton.focus({ preventScroll: true });
});
renderPlayButton.addEventListener("click", () => {
  const tile = sceneRail.querySelector(`[data-scene="${previewedScene.id}"]`);
  renderDialog.close();
  tile.click();
  document.querySelector(".demo-viewport").scrollIntoView({ block: "start" });
  playButton.click();
});
function demoDocument(source, scene, id) {
  // The bundled r128 libraries run inside the sandbox, including on file://.
  const policy = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; base-uri 'none'; form-action 'none';";
  const libraries = showcaseData.vendor.map(code =>
    "<script>" + code.replace(/<\/script/gi, "<\\/script") + "</script>"
  ).join("\n");
  const dependencies = `<meta http-equiv="Content-Security-Policy" content="${policy}">
    <script>
      window.reportFactoryScene = kind => parent.postMessage({ id: ${id}, kind }, "*");
      addEventListener("error", () => window.reportFactoryScene("script"), true);
      addEventListener("unhandledrejection", () => window.reportFactoryScene("script"));
    </script>
    ${libraries}
    <script>
      // Render at screen density or poster resolution, within a bounded pixel budget.
      THREE.WebGLRenderer = class extends THREE.WebGLRenderer {
        constructor(...args) {
          try {
            super(...args);
          } catch (error) {
            window.reportFactoryScene("webgl");
            throw error;
          }
          let ready = false;
          const render = this.render.bind(this);
          this.render = (...frame) => {
            const result = render(...frame);
            if (!ready && !this.getContext().isContextLost()) {
              ready = true;
              requestAnimationFrame(() => window.reportFactoryScene("ready"));
            }
            return result;
          };
          this.domElement.addEventListener("webglcontextlost", () => window.reportFactoryScene("webgl"));
          const setPixelRatio = this.setPixelRatio.bind(this);
          this.setPixelRatio = () => {
            const width = Math.max(innerWidth, 1);
            const height = Math.max(innerHeight, 1);
            const desired = Math.max(devicePixelRatio, 1280 / width);
            setPixelRatio(Math.min(desired, 3, Math.sqrt(2600000 / (width * height))));
          };
          this.setPixelRatio();
          addEventListener("resize", this.setPixelRatio);
        }
      };
    </script>`;

  const mobileControls = scene.id === "aether-foundry" ? `<style>
    @media (max-width: 520px) {
      body > header { top: 9px; left: 11px; }
      body > header h1 { margin: 2px 0; font-size: clamp(12px, 4vw, 18px); letter-spacing: 2px; }
      body > header small { font-size: 8px; letter-spacing: 1px; }
      body > nav { display: flex; gap: 4px; right: 8px; bottom: 8px; }
      body > nav button { padding: 5px 7px; font-size: 9px; letter-spacing: .6px; }
      body > footer { display: none; }
    }
  </style>` : "";

  return source
    .replace(/<head[^>]*>/i, head => head + dependencies + mobileControls)
    .replace(/<script type="importmap">[\s\S]*?<\/script>/i, "")
    .replace(/\bimport\s*\*\s*as\s+THREE\s+from\s*["']three["'];?/, "")
    .replace(/\bimport\s*\{\s*OrbitControls\s*\}\s*from\s*["']three\/addons\/controls\/OrbitControls\.js["'];?/, "const OrbitControls = THREE.OrbitControls;")
    // Updating OrbitControls from its own change handler recurses when damping is enabled.
    .replace(/controls\.addEventListener\("change", \(\) => \{\s*controls\.update\(\);/, 'controls.enableDamping = false;\ncontrols.addEventListener("change", () => {');
}

function demoFailed(reason) {
  const messages = {
    source: "The scene files could not be loaded.",
    webgl: "This browser could not open a WebGL context. You can view the original render or source.",
    script: "The scene reported an error while running. The original render is available.",
    timeout: "The scene did not finish rendering in time. You can retry or view the original render.",
  };
  stopDemo();
  demoStatus.textContent = messages[reason];
}

playButton.addEventListener("click", () => {
  if (liveRequest) {
    return;
  }
  const scene = activeScene;
  liveRequest = true;
  const id = ++liveId;
  playButton.disabled = true;
  playButton.textContent = "Loading…";
  demoStatus.textContent = "";
  try {
    const source = showcaseData.sources?.[scene.file];
    if (!source) throw new Error("Missing scene source.");
    sceneFrame.title = `${scene.name} interactive Three.js demo`;
    sceneFrame.hidden = false;
    sceneFrame.srcdoc = demoDocument(source, scene, id);
    liveTimer = setTimeout(() => demoFailed("timeout"), 30000);
  } catch {
    demoFailed("source");
  }
});

addEventListener("message", event => {
  if (!liveRequest || event.source !== sceneFrame.contentWindow || event.data?.id !== liveId) return;
  const { kind } = event.data;
  if (kind === "webgl" || kind === "script") {
    demoFailed(kind);
    return;
  }
  if (kind !== "ready") return;
  clearTimeout(liveTimer);
  sceneImage.hidden = true;
  playButton.hidden = true;
  stopButton.hidden = false;
});

function showSource(scene) {
  const file = scene.runtime === "Blender" ? scene.file : "index.html";
  document.querySelector("#source-name").textContent = scene.name + " · " + file;
  sourceCode.textContent = showcaseData.sources?.[scene.file] ?? "Source could not be loaded.";
  sourceDialog.showModal();
  sourceCode.parentElement.scrollTo(0, 0);
}
document.querySelector("#show-source").addEventListener("click", () => showSource(activeScene));
renderSourceButton.addEventListener("click", () => showSource(previewedScene));

const fileButtons = [...document.querySelectorAll("[data-file]")];
const taskPath = document.querySelector("#task-file");
const taskCode = document.querySelector("#task-code");
const taskError = document.querySelector("#task-error");
const fileEditor = document.querySelector("#file-editor");
const wrapButton = document.querySelector("#wrap-file");
let activeFile = fileButtons[0];
let packageFiles;

function selectFile(button) {
  activeFile = button;
  taskPath.textContent = button.dataset.file;
  for (const fileButton of fileButtons) {
    fileButton.toggleAttribute("aria-current", fileButton === button);
    if (fileButton === button) fileButton.setAttribute("aria-current", "true");
  }
  taskError.hidden = Boolean(packageFiles?.[button.dataset.file]);
  taskError.textContent = packageFiles ? "This file is unavailable." : "Loading package…";
  const lines = document.createDocumentFragment();
  const source = packageFiles?.[button.dataset.file];
  if (typeof source === "string") {
    taskError.hidden = true;
    for (const line of source.replace(/\r?\n$/, "").split(/\r?\n/)) {
      const item = document.createElement("li");
      const code = document.createElement("code");
      code.textContent = line;
      item.append(code);
      lines.append(item);
    }
  }
  taskCode.replaceChildren(lines);
  fileEditor.scrollTo(0, 0);
}

for (const button of fileButtons) {
  button.addEventListener("click", () => selectFile(button));
}
wrapButton.addEventListener("click", () => {
  const wraps = taskCode.classList.toggle("wrapped");
  wrapButton.setAttribute("aria-pressed", String(wraps));
  if (wraps) fileEditor.scrollLeft = 0;
});
packageFiles = showcaseData.taskPackage;
selectFile(activeFile);
if (!packageFiles) {
  taskError.textContent = "Task package could not be loaded.";
  taskError.hidden = false;
}

const resultChart = document.querySelector("#results-data");
const resultAxis = document.querySelector("#results-axis");
const resultMetric = document.querySelector("#results-metric");
const resultTabs = [...document.querySelectorAll("[data-result]")];
const resultsCaption = document.querySelector("#results-caption");
const modelBrands = new Map([
  ["GPT", "openai"],
  ["Claude", "claude"],
  ["Gemini", "gemini"],
  ["DeepSeek", "deepseek"],
]);
const metrics = {
  overall: {
    name: "Rubric compliance",
    index: 15,
    max: 1,
    value: score => score,
    tick: value => value.toFixed(2),
    description: "Average rubric compliance across 63 tasks.",
  },
  vq: {
    name: "Visual quality",
    index: 16,
    max: 1,
    value: score => score,
    tick: value => value.toFixed(2),
    description: "Average visual quality across 63 tasks.",
  },
  execution: {
    name: "Execution",
    index: 14,
    max: 100,
    value: score => score + "%",
    tick: value => value + "%",
    description: "Share of tasks with a nonblank render.",
  },
  cost: {
    name: "Mean cost per task",
    index: 17,
    max: 20,
    value: score => "$" + score,
    tick: value => "$" + value,
    description: "Mean cost per task, in USD. Lower costs rank first.",
    ascending: true,
  },
};
let resultRows = [];
let resultView = "overall";

function modelLogo(brand, size) {
  const logo = document.createElement("img");
  logo.src = `${brandDir}/${brand}.png`;
  logo.alt = "";
  logo.width = size;
  logo.height = size;
  return logo;
}

function renderResults() {
  const metric = metrics[resultView];
  const sorted = [...resultRows].sort((a, b) => {
    const difference = Number(a[metric.index]) - Number(b[metric.index]);
    return metric.ascending ? difference : -difference;
  });

  resultMetric.textContent = metric.name;
  resultsCaption.textContent = metric.description;
  resultAxis.replaceChildren();
  for (const fraction of [0, 0.25, 0.5, 0.75, 1]) {
    const tick = document.createElement("span");
    tick.textContent = metric.tick(fraction * metric.max);
    tick.style.bottom = fraction * 100 + "%";
    resultAxis.append(tick);
  }

  resultChart.replaceChildren();
  resultChart.setAttribute("aria-label", metric.name + (metric.ascending ? " from lowest to highest" : " from highest to lowest"));
  resultChart.style.setProperty("--bar-count", sorted.length);
  for (const record of sorted) {
    const [model, harness] = record;
    const score = record[metric.index];
    const column = document.createElement("li");
    column.className = "result-column";
    const brand = modelBrands.get(model.split("-", 1)[0]);
    column.title = model + " · " + harness + " · " + metric.value(score);
    column.style.setProperty("--bar-height", Number(score) / metric.max * 100 + "%");

    const label = document.createElement("div");
    label.className = "result-label";
    if (brand) {
      column.dataset.brand = brand;
      const logo = modelLogo(brand, 20);
      logo.className = "result-logo";
      label.append(logo);
    }
    const modelName = document.createElement("strong");
    modelName.textContent = model;
    const harnessName = document.createElement("span");
    harnessName.textContent = harness;
    label.append(modelName, harnessName);

    const track = document.createElement("div");
    track.className = "result-track";
    const value = document.createElement("span");
    value.className = "result-value";
    value.textContent = metric.value(score);
    track.append(value);
    column.append(label, track);
    resultChart.append(column);
  }
  resultChart.parentElement.scrollLeft = 0;
}

for (const tab of resultTabs) {
  tab.addEventListener("click", () => {
    resultView = tab.dataset.result;
    for (const button of resultTabs) button.setAttribute("aria-pressed", String(button === tab));
    if (resultRows.length) renderResults();
  });
}

function setupTradeoff(rows) {
  const tabs = [...document.querySelectorAll("[data-tradeoff]")];
  const costIndex = metrics.cost.index;
  const chartRows = [...rows].sort((a, b) => Number(a[costIndex]) - Number(b[costIndex]));
  const costs = chartRows.map(record => Number(record[costIndex]));
  const minCost = Math.min(0.02, costs[0]);
  const maxCost = Math.max(20, costs.at(-1));
  const minLogCost = Math.log10(minCost);
  const costSpan = Math.log10(maxCost) - minLogCost;
  const x = cost => (Math.log10(cost) - minLogCost) / costSpan;
  const scores = chartRows.flatMap(record => [Number(record[metrics.overall.index]), Number(record[metrics.vq.index])]);
  const minScore = Math.floor(Math.min(...scores) * 10) / 10;
  const maxScore = Math.ceil(Math.max(...scores) * 10) / 10;
  const scoreSpan = Math.max(0.1, maxScore - minScore);
  const y = score => (score - minScore) / scoreSpan;

  const xAxis = document.querySelector("#tradeoff-x-axis");
  const yAxis = document.querySelector("#tradeoff-y-axis");
  const grid = document.querySelector("#tradeoff-grid");
  const plot = document.querySelector("#tradeoff-plot");
  const canvas = document.querySelector("#tradeoff-frontier");
  const context = canvas.getContext("2d");
  const toggle = document.querySelector("#tradeoff-frontier-toggle");
  const choices = document.querySelector("#tradeoff-config");
  const points = document.querySelector("#tradeoff-points");
  const labels = document.querySelector("#tradeoff-labels");
  const costValue = document.querySelector("#tradeoff-cost");
  const rcValue = document.querySelector("#tradeoff-rc");
  const vqValue = document.querySelector("#tradeoff-vq");
  const metricName = document.querySelector("#tradeoff-metric");
  let metric = metrics.overall;

  for (const cost of [minCost, 0.1, 1, 5, maxCost]) {
    const tick = document.createElement("span");
    tick.textContent = "$" + cost;
    tick.style.left = x(cost) * 100 + "%";
    xAxis.append(tick);
    const line = document.createElement("span");
    line.style.left = tick.style.left;
    grid.append(line);
  }
  for (const fraction of [0, 0.25, 0.5, 0.75, 1]) {
    const tick = document.createElement("span");
    tick.textContent = (minScore + fraction * scoreSpan).toFixed(2);
    tick.style.bottom = fraction * 100 + "%";
    yAxis.append(tick);
  }

  function selectPoint(index) {
    const record = chartRows[index];
    choices.selectedIndex = index;
    costValue.textContent = metrics.cost.value(record[costIndex]);
    rcValue.textContent = record[metrics.overall.index];
    vqValue.textContent = record[metrics.vq.index];
    for (const [i, button] of [...points.children].entries()) {
      button.setAttribute("aria-pressed", String(i === index));
    }
    drawChart();
  }

  for (const [index, [model, harness]] of chartRows.entries()) {
    const title = model + " · " + harness;
    choices.add(new Option(title, String(index)));
    const dot = document.createElement("button");
    dot.className = "tradeoff-point";
    dot.type = "button";
    const brand = modelBrands.get(model.split("-", 1)[0]);
    if (brand) dot.append(modelLogo(brand, 18));
    else dot.textContent = "•";
    dot.style.left = x(costs[index]) * 100 + "%";
    dot.addEventListener("click", () => selectPoint(index));
    points.append(dot);
  }

  function drawChart() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context?.scale(ratio, ratio);

    const coordinates = chartRows.map((row, index) => ({
      index,
      model: row[0],
      harness: row[1],
      score: Number(row[metric.index]),
      px: x(costs[index]) * width,
      py: (1 - y(Number(row[metric.index]))) * height,
    }));
    const ordered = [...coordinates].sort((a, b) => a.px - b.px || b.score - a.score);
    const frontier = [];
    for (const point of ordered) {
      if (!frontier.length || point.score > frontier.at(-1).score) frontier.push(point);
    }
    if (context && toggle.checked && frontier.length) {
      context.strokeStyle = "#789084";
      context.lineWidth = 1.5;
      context.setLineDash([5, 4]);
      context.beginPath();
      context.moveTo(frontier[0].px, frontier[0].py);
      for (const [index, point] of frontier.entries()) {
        if (index === 0) continue;
        context.lineTo(point.px, frontier[index - 1].py);
        context.lineTo(point.px, point.py);
      }
      context.stroke();
      context.setLineDash([]);
    }

    const compact = width < 560;
    const represented = new Set(frontier.map(point => point.model.split("-", 1)[0]));
    const otherFamilies = new Map();
    for (const point of coordinates) {
      const family = point.model.split("-", 1)[0];
      if (represented.has(family)) continue;
      if (!otherFamilies.has(family) || point.score > otherFamilies.get(family).score) {
        otherFamilies.set(family, point);
      }
    }
    const chosen = compact ? [frontier[0], frontier.at(-1)] : [...frontier, ...otherFamilies.values()];
    const candidates = new Set([coordinates[choices.selectedIndex], ...chosen]);
    labels.replaceChildren();
    const occupied = coordinates.map(({ px, py }) =>
      ({ left: px - 14, right: px + 14, top: py - 14, bottom: py + 14 })
    );
    for (const point of candidates) {
      if (!point) continue;
      const { px, py, model, harness, index } = point;
      const tag = document.createElement("span");
      tag.className = "tradeoff-label";
      tag.dataset.selected = String(index === choices.selectedIndex);
      tag.textContent = compact ? model : model + " · " + harness;
      labels.append(tag);
      const w = tag.offsetWidth;
      const h = tag.offsetHeight;
      const offsets = [[-w / 2, -36], [-w / 2, 20], [21, -h / 2], [-w - 21, -h / 2],
        [15, -45], [-w - 15, -45], [-w / 2, -58], [-w / 2, 42]];
      const boxes = offsets.map(([dx, dy]) => {
        const left = Math.min(Math.max(px + dx, 2), width - w - 2);
        const top = Math.min(Math.max(py + dy, 2), height - h - 2);
        return { left, top, right: left + w, bottom: top + h };
      });
      const box = boxes.find(b => occupied.every(a =>
        b.right + 3 < a.left || b.left - 3 > a.right || b.bottom + 3 < a.top || b.top - 3 > a.bottom
      ));
      if (!box) {
        tag.remove();
        continue;
      }
      occupied.push(box);
      tag.style.left = box.left + "px";
      tag.style.top = box.top + "px";
      if (context) {
        context.strokeStyle = "#a1afa6";
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(px, py);
        context.lineTo(Math.min(Math.max(px, box.left), box.right), Math.min(Math.max(py, box.top), box.bottom));
        context.stroke();
      }
    }
  }

  function renderMetric() {
    metricName.textContent = metric.name;
    for (const [i, dot] of [...points.children].entries()) {
      const record = chartRows[i];
      dot.style.bottom = y(Number(record[metric.index])) * 100 + "%";
      dot.title = `${record[0]} · ${record[1]} · ${metric.name} ${record[metric.index]} · ${metrics.cost.value(record[costIndex])} per task`;
      dot.setAttribute("aria-label", dot.title);
    }
    drawChart();
  }

  for (const tab of tabs) {
    tab.addEventListener("click", () => {
      metric = metrics[tab.dataset.tradeoff];
      for (const button of tabs) button.setAttribute("aria-pressed", String(button === tab));
      renderMetric();
    });
  }
  choices.addEventListener("change", () => selectPoint(choices.selectedIndex));
  toggle.addEventListener("change", drawChart);
  new ResizeObserver(drawChart).observe(plot);
  const bestScore = Math.max(...chartRows.map(record => Number(record[metric.index])));
  selectPoint(chartRows.findIndex(record => Number(record[metric.index]) === bestScore));
  renderMetric();
  document.querySelector("#tradeoff-details").hidden = false;
}

if (showcaseData.results?.length) {
  resultRows = showcaseData.results;
  renderResults();
  setupTradeoff(resultRows);
} else {
  resultsCaption.textContent = "Benchmark results could not be loaded.";
  document.querySelector("#tradeoff-caption").textContent = "Benchmark results could not be loaded.";
}
