/* Samarqand map preview. Coordinates are WGS84; this is not yet the final 3D game map. */
(function(){
 const center=[39.6542,66.9597];
 const map=L.map('map',{zoomControl:true,preferCanvas:true}).setView(center,12);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
 L.marker(center).addTo(map).bindPopup('<b>Samarqand</b><br>Keyingi bosqichda shahar va tuman chegaralari ajratiladi.').openPopup();
 const lat=document.getElementById('lat'),lon=document.getElementById('lon');
 function show(e){lat.textContent=e.latlng.lat.toFixed(6);lon.textContent=e.latlng.lng.toFixed(6)}
 map.on('mousemove',show);map.on('click',show);show({latlng:L.latLng(center[0],center[1])});
})();