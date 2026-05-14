<script>
  import VLine from "./VLine.svelte";
  export let img = "";
  export let width = "w-32";
  export let border = "";
</script>

<div class="">
  <h2 class="flex justify-center title-plain text-xl font-bold">
    <slot name="title">title</slot>
  </h2>
  {#if img}
    <div class="flex justify-center m-4 {border}">
      <img class={width} src={img} alt="icon" />
    </div>
  {/if}
  <div class="flex my-2">
    <VLine />
    <slot name="text">place some text here</slot>
  </div>
</div>

<style>
</style>
