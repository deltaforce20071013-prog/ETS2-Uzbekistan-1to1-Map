/* Phase 02: Cesium 3D globe preview. WGS84 coordinates; ellipsoid terrain for now. */
(function () {
  "use strict";
  const center = { lon: 66.9597, lat: 39.6542, height: 14500 };
  const $ = (id) => document.getElementById(id);
  const loading = $("loading");
  const latOut = $("lat");
  const lonOut = $("lon");
  const modeOut = $("viewMode");
  let tilted = true;

  if (!window.Cesium) {
    loading.textContent = "3D kutubxonasi yuklanmadi. Internet ulanishini tekshiring.";
    return;
  }

  const viewer = new Cesium.Viewer("map", {
    imageryProvider: new Cesium.OpenStreetMapImageryProvider({
      url: "https://tile.openstreetmap.org/"
    }),
    terrainProvider: new Cesium.EllipsoidTerrainProvider(),
    animation: false,
    timeline: false,
    baseLayerPicker: false,
    geocoder: false,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    fullscreenButton: false,
    infoBox: false,
    selectionIndicator: false,
    scene3DOnly: true,
    shouldAnimate: true,
    requestRenderMode: false
  });

  viewer.scene.globe.show = true;
  viewer.scene.globe.enableLighting = true;
  viewer.scene.globe.depthTestAgainstTerrain = false;
  viewer.scene.screenSpaceCameraController.enableCollisionDetection = true;

  const pin = viewer.entities.add({
    name: "Samarqand markazi",
    position: Cesium.Cartesian3.fromDegrees(center.lon, center.lat, 40),
    point: {
      pixelSize: 11,
      color: Cesium.Color.fromCssColorString("#e0a43b"),
      outlineColor: Cesium.Color.WHITE,
      outlineWidth: 2,
      disableDepthTestDistance: Number.POSITIVE_INFINITY
    },
    label: {
      text: "SAMARQAND",
      font: "bold 13px sans-serif",
      fillColor: Cesium.Color.WHITE,
      outlineColor: Cesium.Color.BLACK,
      outlineWidth: 3,
      style: Cesium.LabelStyle.FILL_AND_OUTLINE,
      pixelOffset: new Cesium.Cartesian2(0, -22),
      disableDepthTestDistance: Number.POSITIVE_INFINITY
    }
  });

  function goHome() {
    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(center.lon, center.lat, center.height),
      orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(tilted ? -48 : -90),
        roll: 0
      },
      duration: 1.5
    });
  }

  $("homeBtn").addEventListener("click", goHome);
  $("tiltBtn").addEventListener("click", function () {
    tilted = !tilted;
    modeOut.textContent = tilted ? "3D TILT" : "TOP";
    goHome();
  });

  const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
  function updateCoordinates(position) {
    const ray = viewer.camera.getPickRay(position);
    const cartesian = ray && viewer.scene.globe.pick(ray, viewer.scene);
    if (!cartesian) return;
    const cartographic = Cesium.Cartographic.fromCartesian(cartesian);
    latOut.textContent = Cesium.Math.toDegrees(cartographic.latitude).toFixed(6);
    lonOut.textContent = Cesium.Math.toDegrees(cartographic.longitude).toFixed(6);
  }
  handler.setInputAction((movement) => updateCoordinates(movement.endPosition), Cesium.ScreenSpaceEventType.MOUSE_MOVE);
  handler.setInputAction((movement) => updateCoordinates(movement.position), Cesium.ScreenSpaceEventType.LEFT_CLICK);

  viewer.camera.moveEnd.addEventListener(function () {
    const pitch = viewer.camera.pitch;
    tilted = pitch > Cesium.Math.toRadians(-80);
    modeOut.textContent = tilted ? "3D" : "TOP";
  });

  goHome();
  viewer.scene.postRender.addEventListener(function firstRender() {
    loading.classList.add("hidden");
    viewer.scene.postRender.removeEventListener(firstRender);
  });
  window.addEventListener("resize", () => viewer.resize());
})();
