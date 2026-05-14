<script>
  // @ts-nocheck

  import imgDs from "@/icon_ds.png";
  import imgDe from "@/icon_de.png";
  import imgXn from "@/icon_xn.png";
  import Gotobutton from "@/components/Gotobutton.svelte";
  import Listbox from "@/components/Listbox.svelte";
  import Clicklist from "@/components/Clicklist.svelte";

  let projects = [
    {
      text: "Widiscover: A question answering application powered by LLMs",
      link: "widiscover",
    },
    {
      text: "Infrang: INFormation Retrieval and ANswer Generation",
      link: "infrang",
    },

    { text: "Anti-captcha application", link: "anticaptcha" },

    { text: "A data analysis on cryptocurrency", link: "cryptocurrency" },

    { text: "Berlin housing data analysis and exploration", link: "berlinhousing" },

    { text: "This site", link: "this_site" },

    { text: "ChessUI", link: "chessui" },

    { text: "Chess engine", link: "chessengine" },

    { text: "Sudoku generator & solver", link: "sudoku" },
  ];
</script>

<section id="projects" class="py-16 ">
  <h2 class="text-3xl font-bold text-center my-12">projects</h2>
  <div class="grid sm:grid-cols-2 grid-cols-1 gap-4">
    {#each projects as project}
    <Clicklist items={project} />
    {/each}
  </div>
</section>

<style>
</style>
