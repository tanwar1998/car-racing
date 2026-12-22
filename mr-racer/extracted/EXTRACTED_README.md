# Extracted / Decoded Assets Guide

This folder contains reverse-engineered/inspection output from the `.unityweb` build files.

## Important reality check

`.unityweb` is **not a single source format**. In Unity WebGL builds the extension is used for several different container/compiled files:

| Build file | What it actually is | Can it be converted back to original JS/FBX? |
|---|---|---|
| `MRR_Poki_5.loader.js` | JavaScript Unity WebGL loader | Already JS (readable) |
| `02be9d9ae1a531c86986db347028ed68.js.unityweb` | Unity WebGL **framework JavaScript** | Already JS (readable, minified/bundled) |
| `3d66475d0720d2344c040d4ced6ed87f.wasm.unityweb` | WebAssembly compiled IL2CPP runtime + game code (C# compiled to C++/WASM) | No: cannot recover original C#/JS source; can disassemble/inspect with WASM tools |
| `b9d584e8cb4b4da7f12a62a30c8c2e81.data.unityweb` | `UnityWebData1.0` archive containing Unity asset bundles/resources/metadata | Contains Unity serialized assets (meshes, textures, audio, scenes, metadata) |

The **original `.fbx`/`.obj` source models are not shipped** inside a WebGL build. What is shipped are Unity serialized `Mesh` assets (vertex/index/normal/UV data) and textures, which can be exported to `.obj`/`.png` for inspection. The original C#/JS source is not shipped either; game logic is compiled into WebAssembly and IL2CPP metadata.

## What was extracted here

### 1) Readable file copies (`extracted/readable/`)
- `framework.js` — copy of the `.js.unityweb` (Unity framework JS)
- `game.wasm` — copy of the `.wasm.unityweb` (compiled WebAssembly binary)
- `unity-loader.js` — copy of `MRR_Poki_5.loader.js`
- `game.data` — copy of the `.data.unityweb` archive

### 2) Unpacked `UnityWebData1.0` archive (`extracted/data/`)
`b9d584e8cb4b4da7f12a62a30c8c2e81.data.unityweb` unpacked into 12 entries:
- `data.unity3d` (13.6 MB) — main Unity asset file (scenes, meshes, textures, scripts refs, audio, etc.)
- `resources.resource`
- `RuntimeInitializeOnLoads.json`
- `ScriptingAssemblies.json`
- `sharedassets0.resource`, `sharedassets2.resource`, `sharedassets3.resource`, `sharedassets5.resource`, `sharedassets6.resource`
- `boot.config`
- `Il2CppData/Metadata/global-metadata.dat`
- `Resources/unity_default_resources`

See `extracted/data/manifest.json`.

### 3) Exported Unity assets (`extracted/exported/`)
From `data.unity3d` using UnityPy:
- `meshes/` — **351 `.obj` mesh exports** (car parts, wheels, props, etc.)
- `textures/` — **476 `.png` texture exports** (sprites/UI/car/road/brand textures)
- `text/` — `TextAsset` exports
- `audio_meta/` — 209 `AudioClip` metadata entries / exported audio where available
- `sprites_meta/` (summary in `export-summary.json`)

Summaries and inspection outputs:
- `extracted/inspection/data-unity3d-summary.json` — object type counts and sample objects
- `extracted/inspection/export-summary.json` — exported asset inventory
- `extracted/inspection/metadata-interesting-strings.txt` — strings from IL2CPP metadata
- `extracted/inspection/monobehaviours-sample.json` — sample MonoBehaviour references

### 4) Why REA could not be used here
Command attempted:
```powershell
npx rea-agents@latest inspect-artifact /absolute/path/to/archive.zip --json
```
REA (`rea-agents@7.2.0`) requires Node.js `22.23.4+`, `24.22.1+`, or `26.12.1+`; this machine has Node `v24.15.0`, so REA refused to launch. I decoded the Unity WebGL containers directly instead.

## How to inspect files

- Open `extracted/readable/framework.js` and `extracted/readable/unity-loader.js` in a code editor (minified JS).
- Open `extracted/exported/meshes/*.obj` in Blender / MeshLab / any 3D viewer.
- Open `extracted/exported/textures/*.png` in an image editor/viewer.
- Search `extracted/inspection/metadata-interesting-strings.txt` for class/field names like `UnLockEveryThing`, `unlockAllCars`, `SetUnlockAllCars`, `GetUnlockAllCars`, `CarPurchaseUpgradeandSuggestionPopup`, etc.

## Deep-dive options (advanced)

- **Disassemble WASM to WAT:** install `wasm-tools`/`wabt`, then `wasm2wat game.wasm -o game.wat`.
- **IL2CPP symbol/method recovery:** use Il2CppDumper with `game.wasm` + `global-metadata.dat` to recover C# class/method/field names and addresses (not original source).
- **Full Unity scene hierarchy export:** UnityPy can walk `GameObject`, `Transform`, `MeshRenderer`, `MeshFilter`, `MonoBehaviour`; see `data-unity3d-summary.json` for object counts (16,944 GameObjects, 12,153 MonoBehaviours, 351 Meshes, 489 Texture2D, 209 AudioClips).
