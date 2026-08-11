# FBX Geo Converter

A client-side web application that converts **FBX** models locally in the browser using **Assimp compiled to WebAssembly**.

![FBX Geo Converter](docs/images/App1.png)

The workflow would be as follows:

1) Generate a **FBX** model from your original BIM models using your preferred authoring tool (Autodesk Revit / Navisworks / AutoCAD / Civil 3D / others)
2) Use the app to convert the **FBX** to **GLB**, the only supported 3D model format on Google Earth Web to date.
3) Edit the geo-location data on the imported **GLB** on Google Earth Web. The provided **KML** can also be imported to Google Earth, and it geo-locates a reference to support the user.

The application is designed for static hosting on **GitHub Pages**. User FBX files are processed in the browser and are not uploaded to a conversion server.

**[Open FBX Geo Converter →](https://diegogonzalezcloud.github.io/FBX-Geo-Converter/)**

![FBX Geo Converter](docs/images/caceres_ex2.png)

## Features

- **FBX → DAE (COLLADA)** for general 3D workflows.
- **FBX → GLB** for Google Earth Web and other glTF-compatible workflows.
- **Reference KML** containing a placemark at the requested WGS84 coordinates to help position the separately imported GLB in Google Earth Web.
- Convenience **GLB + reference KML ZIP**.
- Latitude, longitude, altitude and placement values accept **either a dot or a comma as decimal separator**.
- English interface by default with runtime **ENGLISH / ESPAÑOL** switching.
- Built-in **User Guide** and **About** dialogs.
- No application backend required.

## Repository layout

```text
FBX-Geo-Converter/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml       # Builds WASM and deploys GitHub Pages
│
├── docs/
│   ├── examples/
│   │   └── caceres/
│   │       ├── Caceres.fbx        # Sample FBX model
│   │       └── README.md          # Step-by-step sample tutorial
│   │
│   └── images/
│       ├── App1.png               # Application screenshot
│       ├── App2.png               # Application screenshot
│       ├── caceres_ex.png         # Cáceres example
│       └── caceres_ex2.png        # Cáceres example in Google Earth
│
├── src/
│   └── assimp_bridge.cpp          # C++ bridge between Assimp and WebAssembly
│
├── web/
│   ├── index.html                 # Application interface
│   ├── app.js                     # Conversion, KML and UI logic
│   └── style.css                  # Application styles
│
├── .gitignore                     # Files excluded from Git
├── build.bat                      # Local Windows WASM build
├── CMakeLists.txt                 # Assimp/Emscripten build configuration
├── DEPLOY.md                      # GitHub Pages deployment notes
├── LICENSE                        # MIT License
├── README.md                      # Project documentation
├── start.bat                      # Local development web server
└── VERSION                        # Current application version
```

`assimp.js` and `assimp.wasm` are intentionally **not committed**. GitHub Actions builds them automatically before every Pages deployment.

## 🧪 Try the sample model

Want to test the converter without using your own FBX file?

A sample FBX model of Cáceres is included in this repository together
with a step-by-step Google Earth Web tutorial.

**[Download the sample and follow the tutorial →](docs/examples/caceres/README.md)**

### 🌍 See the result in Google Earth

You can also open the Cáceres example directly in Google Earth Web to see
the expected result after converting and positioning the model.

**[Open the Cáceres example in Google Earth →](https://earth.google.com/web/search/39%c2%b028%2725%2e07%22N+6%c2%b022%2708%2e72%22W/@39.47390118,-6.36918305,429.97522938a,172.56872332d,30y,-31.64346461h,58.94730711t,360r/data=CiwiJgokCSGOcEIPvUNAEeVqfay2u0NAGQ7M4BrodxnAIS0D8mNEhRnAQgIIATIpCicKJQohMUpNY1hBN1BBY0VoTlRPaHd2U3JERXd3S0lzUWd2N2dQIAE6AwoBMEICCABKCAiRtZ3uAxAB?authuser=0)**

## Google Earth Web workflow

The application generates a **GLB** 3D model from a **FBX** 3D model provided by the user (potentially exported either from Autodesk Revit / Navisworks / AutoCAD / Civil 3D.

**[Open FBX Geo Converter →](https://diegogonzalezcloud.github.io/FBX-Geo-Converter/)**

Use the downloaded **GLB** from the app and Import on Google Earth (earth.google.com). For this use the command "Import File" on the "File" menu, located on the Google Earth ribbon.
You can avoid downloading the KML (and even inserting the geo-location data on the app), as you will need to edit on Google Earth the uploaded **GLB** and add manually the geolocation
data (latitude, longitude, altitude...). 

The application also creates a **reference KML placemark** at the entered coordinates. Import the reference KML and the GLB separately and use the placemark as the geographic positioning reference.

The **GLB + KML ZIP** is only a convenience download. It is not a KMZ and does not embed the GLB into KML.

![FBX Geo Converter](docs/images/caceres_ex.png)

## Georeferencing

Coordinates are entered as **WGS84 decimal degrees**. Both decimal separators are accepted:

```text
Latitude:  40.416775
Longitude: -3.703790
```

or:

```text
Latitude:  40,416775
Longitude: -3,703790
```

The generated KML always normalizes coordinates to the standard dot decimal separator automatically.

Additional placement controls include altitude, altitude mode, heading, tilt, roll and uniform scale. These placement values also accept either comma or dot as decimal separator.

## Privacy

Conversion runs in WebAssembly in the browser. The application has no upload endpoint and does not send the selected FBX file to a conversion server.

## Current limitations

- The application focuses on geometry and basic materials.
- External or embedded FBX textures may require additional handling depending on the source model.
- Large FBX files can require significant browser memory.
- Google Earth Web placement of GLB is assisted by the generated KML reference point; the GLB itself is not georeferenced through KML. Therefore, it is the user who needs to add the 
georeference location as to date Google Earth does not support that GLB geo-location automatically.

## Credits

Developed by [Diego González Pascual](https://www.linkedin.com/in/diegogonzalezpascual/) with ChatGPT.

3D import/export is performed with [Assimp](https://github.com/assimp/assimp), compiled to WebAssembly.

## License

This project is released under the MIT License. Assimp is a third-party dependency and remains subject to its own license.
