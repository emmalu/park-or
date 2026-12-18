<script>
    import { createEventDispatcher } from "svelte";
    import { AMENITIES } from "../data/constants";

    export let park;
    export let canTryAnother = true;

    const dispatch = createEventDispatcher();

    const getHours = ({ OPERDAYS, OPERHOURS }) => {
        // "Other" tells a visitor nothing
        if (!OPERHOURS || OPERHOURS === "Other") return "";
        const hours = { Daylight: "Daylight hours", "24 Hours/Day": "Open 24 hours" }[OPERHOURS] || OPERHOURS;
        const days = OPERDAYS === "Sun-Sat" ? "every day" : OPERDAYS;
        return days ? `${hours}, ${days}` : hours;
    };

    $: amenities = Object.keys(AMENITIES).filter((field) => park[field] === "YES");
    $: hours = getHours(park);
    $: directionsUrl = `https://www.google.com/maps/dir/?${new URLSearchParams({
        api: "1",
        destination: `${park.NAME}, ${park.ADDRESS}, Charleston, SC`,
    })}`;

    // moves keyboard and screen reader users to the park that was just picked
    const focusCard = (node) => node.focus({ preventScroll: true });
</script>

<section class="park-card" aria-labelledby="parkName" tabindex="-1" use:focusCard>
    <button class="close" type="button" aria-label="Close" on:click={() => dispatch("close")}>&times;</button>
    <div class="region">{park.REGION}</div>
    <h2 id="parkName">{park.NAME}</h2>
    <div>{park.ADDRESS}</div>
    {#if hours}
        <div>{hours}</div>
    {/if}
    {#if amenities.length > 0}
        <ul>
            {#each amenities as amenity}
                <li>{AMENITIES[amenity]}</li>
            {/each}
        </ul>
    {/if}
    <div class="actions">
        <a class="primary" href={directionsUrl} target="_blank" rel="noreferrer">Directions</a>
        {#if park.URL}
            <a href={park.URL} target="_blank" rel="noreferrer">More info</a>
        {/if}
        {#if canTryAnother}
            <button type="button" on:click={() => dispatch("another")}>Try another</button>
        {/if}
    </div>
</section>

<style>
    /* light in both themes, like the map it sits on */
    .park-card {
        position: absolute;
        z-index: 3;
        top: 10px;
        right: 10px;
        box-sizing: border-box;
        width: 340px;
        max-height: calc(100% - 60px);
        overflow-y: auto;
        padding: 1.25rem;
        border-radius: 12px;
        background-color: #fff;
        color: #08363d;
        box-shadow: 0 4px 20px rgba(8, 54, 61, 0.3);
        text-align: left;
    }
    .park-card:focus {
        outline: none;
    }
    h2 {
        margin: 0 0 0.5rem;
        font-size: 1.5rem;
        line-height: 1.2;
    }
    .region {
        margin-right: 2.5rem;
        color: #b0460f;
        font-weight: 600;
    }
    ul {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin: 0.75rem 0 0;
        padding: 0;
        list-style: none;
    }
    li {
        padding: 0 10px;
        border-radius: 12px;
        background-color: #e3f0e4;
        font-size: 0.875rem;
    }
    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 1rem;
    }
    .actions a,
    .actions button {
        box-sizing: border-box;
        width: auto;
        height: 44px;
        padding: 0 14px;
        border: 1px solid #08363d;
        border-radius: 22px;
        background-color: transparent;
        color: #08363d;
        font: inherit;
        font-weight: 500;
        line-height: 42px;
    }
    .actions .primary {
        background-color: #08363d;
        color: #fff;
    }
    .actions a:hover,
    .actions button:hover {
        text-decoration: underline;
    }
    .close {
        position: absolute;
        top: 6px;
        right: 6px;
        width: 44px;
        height: 44px;
        background-color: transparent;
        color: #08363d;
        font-size: 1.5rem;
    }
    .close:hover {
        background-color: #e3f0e4;
    }

    @media only screen and (max-width: 900px) {
        .park-card {
            top: 48px; /* below the park count */
            max-height: calc(100% - 98px);
        }
    }
    @media only screen and (max-width: 600px) {
        .park-card {
            top: auto;
            right: 10px;
            bottom: 60px; /* keeps the map attribution visible */
            left: 10px;
            width: auto;
            max-height: 60%;
            padding: 1rem;
        }
    }
</style>
