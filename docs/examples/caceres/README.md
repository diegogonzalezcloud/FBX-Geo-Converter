# Cáceres Example

This example provides a sample FBX model that you can use to test
**FBX Geo Converter** and import the resulting GLB model into Google Earth Web.

## Files

- `caceres.fbx` — Sample FBX model used in this tutorial.

## Step 1 — Open FBX Geo Converter

Open the application:

**[Open FBX Geo Converter →](https://diegogonzalezcloud.github.io/FBX-Geo-Converter/)**

The application runs entirely in your browser. The FBX file is processed
locally and is not uploaded to a server.

## Step 2 — Load the sample FBX

Download `caceres.fbx` from this folder if you have not already done so.

Drag and drop `caceres.fbx` into the FBX Geo Converter drop area.

## Step 3 — Enter the geographic coordinates

Use the following values:

| Parameter | Value |
| --- | --- |
| Latitude | `39.4736308` |
| Longitude | `-6.3690906` |
| Altitude | `-24` |
| Altitude mode | `relativeToGround` |
| Heading | `20` |

Leave the remaining orientation and scale parameters at their default
values unless you want to experiment with the model placement.

## Step 4 — Convert the FBX

Click:

**Convert FBX**

The conversion is performed locally in your browser using WebAssembly.

Wait until the conversion has finished.

## Step 5 — Download the GLB

Click:

**Download GLB**

This generates the 3D model that can be imported into Google Earth Web.

## Step 6 — Download the reference KML

Click:

**Download reference KML**

The KML contains a geographic reference point at:

- Latitude: `39.4736308`
- Longitude: `-6.3690906`
- Altitude: `-24 m`

Use this point as a reference when positioning the GLB model in Google Earth Web.

## Step 7 — Import into Google Earth Web

Open Google Earth Web and import the generated GLB model.

You can also import the reference KML to identify the intended geographic
location of the model.

Position the GLB model using the KML point as your geographic reference.

## Expected workflow

`caceres.fbx`

→ **FBX Geo Converter**

→ `caceres.glb`

→ **Google Earth Web**

and:

`caceres.fbx`

→ **FBX Geo Converter**

→ `caceres-reference.kml`

→ **Google Earth Web reference point**

### 🌍 See the result in Google Earth

You can also open the Cáceres example directly in Google Earth Web to see
the expected result after converting and positioning the model.

**[Open the Cáceres example in Google Earth →](https://earth.google.com/web/search/39%c2%b028%2725%2e07%22N+6%c2%b022%2708%2e72%22W/@39.47390118,-6.36918305,429.97522938a,172.56872332d,30y,-31.64346461h,58.94730711t,360r/data=CiwiJgokCSGOcEIPvUNAEeVqfay2u0NAGQ7M4BrodxnAIS0D8mNEhRnAQgIIATIpCicKJQohMUpNY1hBN1BBY0VoTlRPaHd2U3JERXd3S0lzUWd2N2dQIAE6AwoBMEICCABKCAiRtZ3uAxAB?authuser=0)**

---

This example is provided for testing and demonstrating the
FBX Geo Converter workflow.