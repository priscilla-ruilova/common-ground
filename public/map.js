async function initMap() {
    try{
        const libraries = await Promise.all([
        google.maps.importLibrary("maps"),
        google.maps.importLibrary("marker"),
        ]);

        const mapsLibrary = libraries[0];
        const markerLibrary = libraries[1];

        const GoogleMap = mapsLibrary.Map;
        const InfoWindow = mapsLibrary.InfoWindow;
        const AdvancedMarkerElement = markerLibrary.AdvancedMarkerElement;

        const map = new GoogleMap(document.getElementById("map"), {
            center: { lat: 39.9526, lng: -75.1652 },
            zoom: 10,
            mapId: "MAP_API_KEY",
});

   
    //creating an infoWindow
    const infoWindow = new InfoWindow();

    //connecting resources from backend
    const res = await fetch("/resources/api/resources");

    if(!res.ok){
        throw new Error("Unable to get resources")
    }
    const resources = await res.json();

    //adding markers to the map
    const bounds = new google.maps.LatLngBounds();
    let markerCount = 0;

    resources.forEach((resource)=> {
        const coordinates = resource.location?.coordinates;
        const position = {
            lat: coordinates[1],
            lng: coordinates[0]
        }

    //adding the actual markers
    const marker = new AdvancedMarkerElement({
        map: map,
        position: position,
        title: resource.name,
        gmpClickable: true
    });
    //adding to the infoWindow pop-up
     marker.addEventListener("gmp-click", () => {
        const mapCard = document.createElement("div")

        const heading = document.createElement("h3")
        heading.textContent = resource.name;

        const type = document.createElement("p")
        type.textContent = `Resource Type: ${resource.resourceType}`

        const address = document.createElement("p")
        address.textContent = `Address: ${resource.address}`

        mapCard.append(heading, type, address);

        if(resource.phoneNumber) {
            const phoneNumber = document.createElement("p")
            phoneNumber.textContent = `Phone Number: ${resource.phoneNumber}` 
            mapCard.append(phoneNumber);
        }
        if(resource.websiteLink) {
            const websiteLink = document.createElement("p")
            websiteLink.textContent = `Website: ${resource.websiteLink}`
            mapCard.append(websiteLink);
        }

        infoWindow.setContent(mapCard);
        infoWindow.open({
            anchor: marker,
            map: map
        })
     });

     bounds.extend(position);
     markerCount++
    })

    //this part makes it so that the map frames around the resources
    if (markerCount > 1){
        map.fitBounds(bounds)
    }else if(markerCount === 1){
        map.setCenter(bounds.getCenter());
        map.setZoom(14);
    }
    console.log(`${markerCount} resource markers added`)
  } catch (error){
    console.error("Map failed to render:", error)
  }
}
window.initMap = initMap;
