<script>
    import playSVG from "./../assets/play-fill.svg";
    import { allParkAttributes, regionalStats } from "../data/stores";
    import { PARKS_URL, NON_AMENITY_FIELDS, HOME } from "../data/constants";

    import {
        Map,
        Popup,
        LngLatBounds,
        NavigationControl,
        GeolocateControl,
        ScaleControl,
        setWorkerUrl,
    } from "maplibre-gl";
    import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
    import "maplibre-gl/dist/maplibre-gl.css";

    // MapLibre can't locate its worker file by itself once bundled
    setWorkerUrl(workerUrl);

    export let parkNumberText = "";

    export let parkFields = [];

    const amenityFields = parkFields.sort().filter((field) => !NON_AMENITY_FIELDS.includes(field));

    let parks = [];
    let selectedAmenities = [];

    const fetchParks = async () => {
        const params = new URLSearchParams({
            where: "STATUS = 'ACTIVE'",
            outFields: parkFields.join(","),
            f: "geojson",
        });
        const response = await fetch(`${PARKS_URL}?${params}`);
        return response.json();
    };

    // parks with any of the selected amenities, or every park when none are selected
    const getFilteredParks = () =>
        parks.filter(({ properties }) =>
            selectedAmenities.length === 0 || selectedAmenities.some((amenity) => properties[amenity] === "YES")
        );

    const updateParkNumberText = () => {
        parkNumberText = `<strong>${getFilteredParks().length} Park Results</strong>`;
    };

    const updateStats = () => {
        $allParkAttributes = parks.map(({ properties }) => ({ ...properties, AREA: properties.Shape__Area }));

        const counts = {};
        for (const { properties } of parks) {
            counts[properties.REGION] = (counts[properties.REGION] || 0) + 1;
        }
        $regionalStats = Object.entries(counts)
            .map(([region, count]) => ({ region, count }))
            .sort((a, b) => b.count - a.count);
    };

    const getBounds = (geometry) => {
        const bounds = new LngLatBounds();
        const polygons = geometry.type === "MultiPolygon" ? geometry.coordinates : [geometry.coordinates];
        for (const point of polygons.flat(2)) {
            bounds.extend(point);
        }
        return bounds;
    };

    // built as DOM nodes so text from the parks service is never parsed as HTML
    const createPopupContent = (properties) => {
        const content = document.createElement("div");
        const add = (tag, text) => {
            const element = document.createElement(tag);
            element.textContent = text;
            content.append(element);
            return element;
        };
        add("h3", properties.NAME);
        add("strong", properties.ADDRESS);
        add("div", amenityFields.filter((amenity) => properties[amenity] === "YES").join(", "));
        if (properties.URL) {
            const link = document.createElement("a");
            link.href = properties.URL;
            link.target = "_blank";
            link.rel = "noreferrer";
            link.textContent = "More Info";
            content.append(link);
        }
        return content;
    };

    const triggerParksLottery = (map) => {
        // some parks have no shape to zoom to
        const candidates = getFilteredParks().filter((park) => park.geometry);
        if (candidates.length === 0) return;

        //add disabled attribute to prevent excessive play :)
        const playButton = document.getElementById("playButton");
        playButton.setAttribute("disabled", "disabled");

        let timeToRun = candidates.length > 30 ? Math.floor(candidates.length / 3) : candidates.length; //seconds

        //show timer
        const timerDiv = document.createElement("div");
        timerDiv.id = "timerDiv";
        timerDiv.className = "maplibregl-ctrl maplibregl-ctrl-group";
        timerDiv.textContent = `: ${timeToRun}`;
        const timerControl = {
            onAdd: () => timerDiv,
            onRemove: () => timerDiv.remove(),
        };
        map.addControl(timerControl, "bottom-right");

        const timer = setInterval(() => {
            timeToRun--;
            timerDiv.textContent = `: ${timeToRun}`;

            const park = candidates[Math.floor(Math.random() * candidates.length)];
            const bounds = getBounds(park.geometry);
            map.getSource("picked-park").setData({
                type: "Feature",
                properties: {},
                geometry: { type: "Point", coordinates: bounds.getCenter().toArray() },
            });

            if (timeToRun <= 0) {
                clearInterval(timer);
                playButton.removeAttribute("disabled");
                map.removeControl(timerControl);
                map.fitBounds(bounds, { padding: 40 });
            }
        }, 1000);
    };

    const createFilters = (map) => {
        //populate filter select options from park fields
        const filterSelect = document.getElementById("filterOptions");
        const optionStyle = "display:inline-flex;align-items:center;"
        const filterOptions = amenityFields.map((attribute) =>
            `<div style="${optionStyle}" class="filterOption">
                <input type="checkbox" id="${attribute}" name="interest" value="${attribute}" />
                <label for="${attribute}">${attribute}</label>
            </div>`
        );
        filterSelect.innerHTML = `<fieldset><legend>Filter by Amenities</legend>${filterOptions.join("")}</fieldset><small><a href="#" id="resetFilterButton">Reset Filters</a></small>`;

        const filterInputs = Array.from(filterSelect.querySelectorAll("input"));
        const applyFilters = () => {
            selectedAmenities = filterInputs.filter((input) => input.checked).map((input) => input.value);
            const filter = selectedAmenities.length > 0
                ? ["any", ...selectedAmenities.map((amenity) => ["==", ["get", amenity], "YES"])]
                : null;
            map.setFilter("parks-fill", filter);
            map.setFilter("parks-outline", filter);
            updateParkNumberText();
        };
        for (const input of filterInputs) {
            input.addEventListener("click", applyFilters);
        }
        document.getElementById("resetFilterButton").addEventListener("click", () => {
            for (const input of filterInputs) {
                input.checked = false;
            }
            applyFilters();
        });
    };

    const createHomeControl = () => {
        const container = document.createElement("div");
        return {
            onAdd: (map) => {
                container.className = "maplibregl-ctrl maplibregl-ctrl-group home-control";
                container.innerHTML = '<button type="button" title="Default map view" aria-label="Default map view">&#8962;</button>';
                container.firstChild.addEventListener("click", () => map.flyTo(HOME));
                return container;
            },
            onRemove: () => container.remove(),
        };
    };

    const createMap = (domNode) => {
        const map = new Map({
            container: domNode,
            style: "https://tiles.openfreemap.org/styles/positron",
            ...HOME,
            minZoom: 10,
            maxZoom: 15,
            maxPitch: 0,
            dragRotate: false,
        });
        map.touchZoomRotate.disableRotation();
        map.keyboard.disableRotation();

        map.addControl(new NavigationControl({ showCompass: false }), "top-left");
        map.addControl(createHomeControl(), "top-left");
        map.addControl(new GeolocateControl({}), "top-left");
        map.addControl(new ScaleControl({}), "bottom-left");

        const parksRequest = fetchParks();
        map.on("load", async () => {
            const parksData = await parksRequest;
            parks = parksData.features;

            map.addSource("parks", {
                type: "geojson",
                // the map can't draw parks without a shape, but they still count in the stats
                data: { ...parksData, features: parks.filter((park) => park.geometry) },
            });
            map.addLayer({
                id: "parks-fill",
                type: "fill",
                source: "parks",
                paint: { "fill-color": "rgba(30, 125, 40, 0.15)" },
            });
            map.addLayer({
                id: "parks-outline",
                type: "line",
                source: "parks",
                paint: { "line-color": "rgb(30, 125, 20)", "line-opacity": 0.8, "line-width": 1.3 },
            });
            map.addSource("picked-park", {
                type: "geojson",
                data: { type: "FeatureCollection", features: [] },
            });
            map.addLayer({
                id: "picked-park",
                type: "circle",
                source: "picked-park",
                paint: { "circle-color": "rgba(201, 85, 28, 0.75)", "circle-radius": 8 },
            });

            map.on("click", "parks-fill", (event) => {
                new Popup()
                    .setLngLat(event.lngLat)
                    .setDOMContent(createPopupContent(event.features[0].properties))
                    .addTo(map);
            });
            map.on("mouseenter", "parks-fill", () => (map.getCanvas().style.cursor = "pointer"));
            map.on("mouseleave", "parks-fill", () => (map.getCanvas().style.cursor = ""));

            createFilters(map);
            updateParkNumberText();
            updateStats();

            //add event listener to play button
            const playButton = document.getElementById("playButton");
            playButton.removeAttribute("disabled");
            playButton.addEventListener("click", () => triggerParksLottery(map));
        });

        //delete arrow after 7.5 seconds
        setTimeout(() => {
            const arrow = document.getElementById("arrow");
            arrow.remove();
        }, 7500);

        return {
            destroy() {
                map.remove();
            },
        };
    }

</script>

<div class="app-header">
    <div>
        <h1>PARK-Or</h1>
        <div class="discover"><div class="desktop-hidden">Play &amp; Discover<hr></div>Every Park's a Winner</div>
    </div>
    <div id="filterOptions"></div>
    <div class="button-container">
        <div>
            <button id="playButton" type="button" disabled><img src={playSVG} alt="play icon" /></button>
        </div>
    </div>
</div>
<div class="container">
    <div class="map-view" use:createMap></div>
</div>
{#if parkNumberText}
    <div class="park-count-text">{@html parkNumberText}</div>
{/if}
<p id="arrow" class="animate">&downarrow;</p>

<style>
    /* the popup is white in both themes, and the global button style is 64px round */
    .map-view :global(.maplibregl-popup-content),
    .map-view :global(.maplibregl-popup-close-button),
    .map-view :global(.maplibregl-popup-content a) {
        color: #08363d;
    }
    .map-view :global(.maplibregl-popup-content a) {
        text-decoration: underline;
    }
    .map-view :global(.maplibregl-popup-content h3) {
        margin: 0 1rem 0.5rem 0;
    }
    .map-view :global(.maplibregl-popup-close-button) {
        width: 24px;
        height: 24px;
    }
    .map-view :global(.home-control button) {
        font-size: 20px;
        color: #333;
    }
    .map-view :global(#timerDiv) {
        padding: 4px 12px;
    }

    .app-header {
        display: flex;
        justify-content: space-between;
        text-align: center;
        vertical-align: middle;
        margin: 0 2rem;
    }

    .button-container {
        align-items: center;
        text-align: center;
        display: block;
        padding: 0 1rem;
        align-self: center;
    }

    .map-view {
        height: 70vh;
        width: 100vw;
    }

    .park-count-text {
        text-align: left;
        margin: 0.5rem 2rem;
    }

    .discover {
        margin: 1em 0;
    }

    .desktop-hidden {
        display: none;
    }

    #filterOptions {
        /* position: relative;
        display: none;
        flex-wrap: wrap;
        max-width: 50vw;
        justify-content: center; */
        font-size: small;
        max-width: 60vw;
        color: rgba(255, 255, 255, 0.87);
        background-color: #08363d;
    }

    .animate {
        animation: bounce 2s infinite;
    }
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-30px);
        }
        60% {
            transform: translateY(-15px);
        }
    }

    @media only screen and (max-width: 600px) {
        .app-header{
            flex-direction: column;
            justify-content:center;
            align-items:center;
            text-align: center;
        }
        .discover {
            /* display: none; */
            color: #c9551c;
            text-shadow: #fff 0 0 .25px;
        }
        .desktop-hidden {
            display: block;
        }
        .button-container{
            display: flex;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            padding: 1rem 0;
        }
        #filterOptions{
            text-align: left;
        }
        
    }

</style>
