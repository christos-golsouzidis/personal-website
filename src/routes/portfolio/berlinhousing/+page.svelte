<script>
  // @ts-nocheck
  import Content from "./berlin_rental_analytics.md"
  import Navbar from "@/components/Navbar.svelte";
  import Clicklist from "@/components/Clicklist.svelte";
  import Intro from "@/components/Intro.svelte";

  let name = "Berlin Rental Analytics";
  let titleList = ["Orchestration", "Data Processing", "Storage", "Transformation", "Visualization"];
  let techList = [
    ["Prefect"],
    ["Polars"],
    ["DuckDB"],
    ["dbt"],
    ["Streamlit"],
  ];
  let githubLink = "https://github.com/christos-golsouzidis/Berlin_rental_analytics";

  let rel_items = [
    {
      text: "A data analysis on cryptocurrency",
      link: "cryptocurrency",
    },

    { text: "Anti-captcha application", link: "anticaptcha" },

    { text: "Infrang (INFormation Retrieval and ANswer Generation)", link: "infrang" },
  ];
</script>

<section>
  <div class="portfolio my-8">
    <Intro {titleList} {techList} {githubLink} {name}></Intro>
    <Content />
  </div>
  <div class="mt-8 mb-20">
    <div class="portfolio">
      <h2>See also</h2>
    </div>
    <p>See some other relevant projects:</p>
    <div class="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 my-8">
      {#each rel_items as item}
        <Clicklist items={item}></Clicklist>
      {/each}
    </div>
  </div>
</section>

<style>
</style>
