<script>
  import { DateTime } from "luxon";
  import { PARKS_URL } from "../data/constants";

  const d = DateTime.now();

</script>

<footer>
  <div>Data Source: <a class="source" href={PARKS_URL.replace("/query", "")} target="_blank" rel="noreferrer">City of Charleston GIS</a></div>
  <div>
    <span class="desktop-only">Developed by</span>
    <a class="author" href="https://emmalu.net" target="_blank" rel="noreferrer">emmalu</a>
    &copy; {d.year}
  </div>
</footer>
<style>
  footer {
    padding: 0.75rem 1.25rem;
    background-color: #08363d;
    color: #fff;
    font-size: 0.8125rem;
    text-align: left;
  }
  .source, .source:hover {
    color: inherit;
    text-decoration: underline;
  }
  .author, .author:hover {
    color: #f0824a; /* the button orange is too dark to read here */
  }
  .author:hover {
    text-decoration: underline;
  }

  @media only screen and (max-width: 900px) {
    footer {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      padding: 0.25rem 1rem;
    }
  }
  @media only screen and (max-width: 600px) {
    .desktop-only {
      display: none;
    }
  }
</style>
