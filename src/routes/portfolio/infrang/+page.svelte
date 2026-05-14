<script>
// @ts-nocheck

  import Listbox from "@/components/Listbox.svelte";
  import Content from "./infrang.md";
  import Navbar from "@/components/Navbar.svelte";
  import Clicklist from "@/components/Clicklist.svelte";
  import Intro from "@/components/Intro.svelte";

  let name = "Infrang"
  let subname = "INFormation Retrieval and ANswer Generation"
  let githubLink = "https://github.com/christos-golsouzidis/Infrang"
  let titleList = ["front end", "back end", "databases", "LLMs", "external API",]
  let techList = [["html", "css"],["python", "FastAPI"],["QDrant"],[
      "BAAI/bge-small-en-v1.5",
      "prithivida/Splade_PP_en_v1",
      "ramsrigouthamg/t5_paraphraser",
      "llama-3.3-70b-versatile (via Groq API)",
    ],["Groq Cloud API"]]

  let rel_items=[{
      text: "Widiscover: A question answering application powered by LLMs",
      link: "widiscover",
  },

    { text: "Anti-captcha application", link: "anticaptcha" },

    { text: "Text recognition application", link: "textrecognition" },

];
</script>

<section>
  <div class="portfolio">
  <Intro {githubLink} {name} {subname} {techList} {titleList}></Intro>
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
