<script>
  // @ts-nocheck

  import Listbox from "@/components/Listbox.svelte";
  import VLine from "./VLine.svelte";
  export let name = "name";
  export let subname = "";
  export let titleList = [];
  export let techList = [[]];
  export let githubLink = "";
</script>

<div class="my-8 portfolio">
  <h1 class="my-8">{name}</h1>
  <h1 class="customizedSubname">{subname}</h1>
  <h2>Github link</h2>
  <p>See the whole project here:</p>
  <a href={githubLink}>{githubLink}</a>
  <h2>Tech stack</h2>
  <div class="flex">
    <VLine />
    <div class="block">
      {#each titleList as title, index}
        <Listbox {title} techs={techList[index]}></Listbox>
      {/each}
    </div>
  </div>
</div>

<style>
  .customizedSubname {
    font-size: 16pt;
  }
</style>
