<script>
    import playSVG from "./../assets/play-fill.svg";
    import { tick } from "svelte";
    import ParkCard from "./ParkCard.svelte";
    import { PARKS_URL, PARK_FIELDS, AMENITIES, HOME } from "../data/constants";

    import {
        Map,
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

    const SHUFFLE_STEPS = 16;
    const SHUFFLE_INTERVAL = 150; // milliseconds

    let map;
    let mapContainer;
    let parks = [];
    let selectedAmenities = [];
    let selectedPark = null;
    let shuffling = false;

    // parks with all of the selected amenities
    $: filteredParks = parks.filter(({ properties }) =>
        selectedAmenities.every((amenity) => properties[amenity] === "YES")
    );
    // some parks have no shape to zoom to
    $: candidates = filteredParks.filter((park) => park.geometry);
    // how many parks would be left with each amenity added to the current selection
    $: amenityCounts = Object.fromEntries(Object.keys(AMENITIES).map((amenity) =>
        [amenity, filteredParks.filter(({ properties }) => properties[amenity] === "YES").length]
    ));
    $: if (selectedPark && !filteredParks.includes(selectedPark)) closeCard();

    const fetchParks = async () => {
        const params = new URLSearchParams({
            where: "STATUS = 'ACTIVE'",
            outFields: PARK_FIELDS.join(","),
            f: "geojson",
        });
        const response = await fetch(`${PARKS_URL}?${params}`);
        return response.json();
    };

    const getBounds = (geometry) => {
        const bounds = new LngLatBounds();
        const polygons = geometry.type === "MultiPolygon" ? geometry.coordinates : [geometry.coordinates];
        for (const point of polygons.flat(2)) {
            bounds.extend(point);
        }
        return bounds;
    };

    const markPark = (park) => {
        map.getSource("picked-park").setData({
            type: "FeatureCollection",
            features: park
                ? [{
                    type: "Feature",
                    properties: {},
                    geometry: { type: "Point", coordinates: getBounds(park.geometry).getCenter().toArray() },
                }]
                : [],
        });
    };

    const showPark = async (park) => {
        selectedPark = park;
        markPark(park);
        await tick();

        // keep the park clear of the card, which is below it on mobile and beside it on desktop
        const card = mapContainer.querySelector(".park-card");
        const padding = { top: 40, right: 40, bottom: 40, left: 40 };
        if (window.matchMedia("(max-width: 600px)").matches) {
            padding.bottom += card.offsetHeight + 60;
        } else {
            padding.right += card.offsetWidth + 10;
        }
        map.fitBounds(getBounds(park.geometry), { padding });
    };

    const closeCard = () => {
        selectedPark = null;
        markPark(null);
    };

    const triggerParksLottery = () => {
        const others = candidates.filter((park) => park !== selectedPark);
        const pool = others.length > 0 ? others : candidates;
        const pickRandom = () => pool[Math.floor(Math.random() * pool.length)];

        shuffling = true;
        selectedPark = null;
        mapContainer.scrollIntoView({ block: "nearest" });

        let stepsLeft = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : SHUFFLE_STEPS;
        const timer = setInterval(() => {
            stepsLeft--;
            const park = pickRandom();
            if (stepsLeft > 0) {
                markPark(park);
                return;
            }
            clearInterval(timer);
            shuffling = false;
            showPark(park);
        }, SHUFFLE_INTERVAL);
    };

    const filterMap = (amenities) => {
        const filter = amenities.length > 0
            ? ["all", ...amenities.map((amenity) => ["==", ["get", amenity], "YES"])]
            : null;
        map.setFilter("parks-fill", filter);
        map.setFilter("parks-outline", filter);
    };
    // the park layers exist once the parks have loaded
    $: if (parks.length > 0) filterMap(selectedAmenities);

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
        map = new Map({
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
                if (shuffling) return;
                const { OBJECTID } = event.features[0].properties;
                showPark(parks.find((park) => park.properties.OBJECTID === OBJECTID));
            });
            map.on("mouseenter", "parks-fill", () => (map.getCanvas().style.cursor = "pointer"));
            map.on("mouseleave", "parks-fill", () => (map.getCanvas().style.cursor = ""));
        });

        return {
            destroy() {
                map.remove();
            },
        };
    }

</script>

<header>
    <div class="title-bar">
        <div>
            <h1>PARK-Or</h1>
            <div class="tagline">Where every Park's a Winner</div>
        </div>
        <button id="playButton" type="button" disabled={shuffling || candidates.length === 0} on:click={triggerParksLottery}>
            <img src={playSVG} alt="" />Surprise me
        </button>
    </div>
    <div class="filters">
        <fieldset disabled={parks.length === 0 || shuffling}>
            <legend class="visually-hidden">Filter by amenities</legend>
            <div class="chips">
                {#each Object.entries(AMENITIES) as [field, name]}
                    <div class="chip" class:empty={parks.length > 0 && amenityCounts[field] === 0}>
                        <input class="visually-hidden" type="checkbox" id={field} value={field} disabled={amenityCounts[field] === 0} bind:group={selectedAmenities} />
                        <label for={field}>{name} <span class="count">{parks.length > 0 ? amenityCounts[field] : ""}</span></label>
                    </div>
                {/each}
            </div>
        </fieldset>
        <div class="park-count" role="status">{parks.length > 0 ? `${filteredParks.length} Parks` : "Loading parks..."}</div>
        <button id="resetFilterButton" class:unused={selectedAmenities.length === 0} type="button" on:click={() => (selectedAmenities = [])}>Clear</button>
    </div>
</header>
<div class="container" bind:this={mapContainer}>
    <div class="map-view" use:createMap></div>
    {#if selectedPark}
        <ParkCard
            park={selectedPark.properties}
            canTryAnother={candidates.some((park) => park !== selectedPark)}
            on:close={closeCard}
            on:another={triggerParksLottery}
        />
    {/if}
</div>

<style>
    .container {
        position: relative;
        flex: 1 0 320px; /* fills the screen, and the page scrolls if it's too short */
        grid-area: 1 / 2 / -1 / -1; /* beside the pane */
    }
    .map-view :global(.home-control button) {
        font-size: 20px;
        color: #333;
    }

    /* dark in both themes */
    header {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        overflow-y: auto;
        padding: 1.5rem 1.25rem;
        background-color: #08363d;
        color: #fff;
        text-align: left;
    }
    .title-bar {
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        gap: 1rem;
        text-align: center;
    }
    h1 {
        margin: 0;
        font-size: 2rem;
        line-height: 1.2;
    }
    .tagline {
        color: rgba(255, 255, 255, 0.8);
    }
    #playButton {
        display: flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: auto;
        height: 44px;
        padding: 0 20px 0 14px;
        border-radius: 24px;
        background-color: var(--orange);
        color: #fff;
        font: inherit;
        font-weight: 600;
    }
    #playButton:hover:enabled {
        background-color: #a04010;
    }
    #playButton img {
        width: 24px;
        height: 24px;
    }

    .filters {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        gap: 8px;
    }
    fieldset {
        grid-column: 1 / -1;
        min-width: 0; /* lets the chips scroll instead of widening the page */
        margin: 0;
        padding: 0;
        border: 0;
    }
    .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }
    .chip {
        position: relative;
        flex-shrink: 0;
    }
    .chip label {
        display: block;
        padding: 5px 13px;
        border: 1px solid rgba(255, 255, 255, 0.5);
        border-radius: 18px;
        font-size: 0.875rem;
        white-space: nowrap;
        cursor: pointer;
    }
    .chip label:hover {
        border-color: #fff;
    }
    .chip.empty label {
        border-color: rgba(255, 255, 255, 0.25);
        color: rgba(255, 255, 255, 0.5);
        cursor: not-allowed;
    }
    /* fixed width so the chips don't rewrap as counts change */
    .count {
        display: inline-block;
        min-width: 2ch;
        font-variant-numeric: tabular-nums;
        text-align: right;
        opacity: 0.75;
    }
    .chip input:checked + label {
        border-color: #fff;
        background-color: #fff;
        color: #08363d;
    }
    .chip input:focus-visible + label {
        outline: 2px solid #fff;
        outline-offset: 2px;
    }
    #resetFilterButton {
        flex-shrink: 0;
        width: auto;
        height: 36px;
        padding: 0 8px;
        border-radius: 18px;
        background-color: transparent;
        color: #fff;
        font: inherit;
        font-size: 0.875rem;
        text-decoration: underline;
    }
    /* keeps its space so the chips don't rewrap and move the map */
    #resetFilterButton.unused {
        visibility: hidden;
    }
    .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: 0;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }

    .park-count {
        font-weight: 600;
    }
    .map-view {
        position: absolute;
        inset: 0;
    }

    /* title beside the button, with one scrolling row of chips below */
    @media only screen and (max-width: 900px) {
        header {
            position: relative;
            display: block;
            overflow: visible;
            padding: 0.75rem 1rem;
        }
        .title-bar {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
        }
        #playButton {
            align-self: center;
        }
        .filters {
            display: flex;
            margin-top: 0.75rem;
        }
        h1 {
            font-size: 1.75rem;
        }
        .tagline {
            font-size: 0.875rem;
        }
        .chips {
            flex-wrap: nowrap;
            overflow-x: auto;
            padding: 4px; /* room for the focus outline */
            scrollbar-width: none;
        }
        .chip label {
            padding: 8px 14px;
        }
        #resetFilterButton.unused {
            display: none;
        }
        /* on the top right of the map, just below the header */
        .park-count {
            position: absolute;
            z-index: 2;
            top: calc(100% + 10px);
            right: 10px;
            padding: 2px 12px;
            border-radius: 14px;
            background-color: #fff;
            color: #08363d;
            box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.1);
            pointer-events: none;
        }
    }
</style>
