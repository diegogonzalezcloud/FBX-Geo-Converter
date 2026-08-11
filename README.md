# FBX Geo Converter

A client-side web application that converts **FBX** models locally in the browser using **Assimp compiled to WebAssembly**.

The application is designed for static hosting on **GitHub Pages**. User FBX files are processed in the browser and are not uploaded to a conversion server.

## Features

- **FBX → DAE (COLLADA)** for general 3D workflows.
- **FBX → KMZ for Google Earth Pro** with WGS84 position, altitude, orientation and scale.
- Google Earth Pro compatibility pass that converts COLLADA `<polylist>` primitives to `<triangles>` before packaging the KMZ.
- **FBX → GLB** for Google Earth Web.
- **Reference KML** containing a placemark at the requested WGS84 coordinates to help position the separately imported GLB in Google Earth Web.
- Convenience **GLB + reference KML ZIP**.
- English interface by default with runtime **ENGLISH / ESPAÑOL** switching.
- Built-in **User Guide** and **About** dialogs.
- No application backend required.

## Repository layout

```text
.
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── src/
│   └── assimp_bridge.cpp
├── web/
│   ├── index.html
│   ├── app.js
│   └── style.css
├── CMakeLists.txt
├── build.bat
├── start.bat
├── LICENSE
└── VERSION
```

`assimp.js` and `assimp.wasm` are intentionally **not committed**. GitHub Actions builds them automatically before every Pages deployment.

## Publish on GitHub Pages

### 1. Create the repository

Create a new GitHub repository, for example:

```text
fbx-geo-converter
```

### 2. Push this project to `main`

From the extracted project folder:

```bash
git init
git add .
git commit -m "Release FBX Geo Converter 1.0.0"
git branch -M main
git remote add origin https://github.com/YOUR-USER/fbx-geo-converter.git
git push -u origin main
```

### 3. Enable GitHub Pages

In the GitHub repository open:

**Settings → Pages → Build and deployment → Source → GitHub Actions**

The included workflow will then:

1. check out the repository;
2. install Emscripten 6.0.6;
3. fetch Assimp 6.0.5 through CMake;
4. compile only the required FBX importer plus COLLADA/glTF exporters to WebAssembly;
5. generate `assimp.js` and `assimp.wasm`;
6. assemble the static site;
7. deploy it to GitHub Pages.

After a successful run, the site will normally be available at:

```text
https://YOUR-USER.github.io/fbx-geo-converter/
```

You do **not** need to run `build.bat` on any computer for the GitHub Pages version. The build happens on GitHub Actions.

## Local Windows test

Local prerequisites available in `PATH`:

- Git
- CMake
- Ninja
- Python 3

Then:

1. Run `build.bat`.
2. Wait for `web/assimp.js` and `web/assimp.wasm` to be generated.
3. Run `start.bat`.
4. Open `http://localhost:8000/` if the browser does not open automatically.

`build.bat` downloads Emscripten locally into `.emsdk`, fetches Assimp 6.0.5 and creates the WebAssembly runtime.

## Google Earth workflows

### Google Earth Pro

Use **KMZ**. The package contains:

```text
doc.kml
models/model.dae
```

The KML stores location, orientation and scale. Before packaging, COLLADA polygon lists are triangulated for improved Google Earth Pro compatibility.

### Google Earth Web

Use **GLB**. Google Earth Web does not use the KML `<Model>` + COLLADA workflow in the same way as Google Earth Pro.

The application therefore also creates a **reference KML placemark** at the entered coordinates. Import the reference KML and the GLB separately and use the placemark as the geographic positioning reference.

The **GLB + KML ZIP** is only a convenience download. It is not a KMZ and does not embed the GLB into KML.

## Georeferencing

Coordinates are entered as **WGS84 decimal degrees**:

```text
Latitude:  40.416775
Longitude: -3.703790
```

Additional placement controls include altitude, altitude mode, heading, tilt, roll and uniform scale.

## Privacy

Conversion runs in WebAssembly in the browser. The application has no upload endpoint and does not send the selected FBX file to a conversion server.

## Current limitations

- The application focuses on geometry and basic materials.
- External or embedded FBX textures may require additional handling depending on the source model.
- Large FBX files can require significant browser memory.
- Google Earth Web placement of GLB is assisted by the generated KML reference point; the GLB itself is not georeferenced through KML.

## Credits

Developed by [Diego González Pascual](https://www.linkedin.com/in/diegogonzalezpascual/) with ChatGPT.

3D import/export is performed with [Assimp](https://github.com/assimp/assimp), compiled to WebAssembly.

## License

This project is released under the MIT License. Assimp is a third-party dependency and remains subject to its own license.
