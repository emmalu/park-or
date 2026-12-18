<script>
  import { DateTime } from "luxon";

  const d = DateTime.now();

</script>

<small>
  Developed by
  <a href="https://emmalu.net" target="_blank" rel="noreferrer">emmalu</a>
   &copy; {d.year}
</small>
<style>
  small{
    padding-bottom: 0.25rem;
  }
  a, a:hover {
    color: var(--orange);
  }
  a:hover {
    text-decoration: underline;
  }
</style>
