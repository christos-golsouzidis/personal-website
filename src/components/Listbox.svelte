<script>
  export let title;
  export let techs;
</script>

<div class="my-2 md:flex justify-start">
  <p class="font-semibold">
    {title}&nbsp;:
  </p>
  <div class="gap-2 flex flex-wrap">
    {#each techs as tech}
      <div class="tech">
        <div class="bg-[#e4e7f2] text-[rgb(0,0,196)] px-2 mx-2 rounded-md font-medium">

          {tech}
        </div>
      </div>
    {/each}
  </div>
</div>

<style>
  .tech {
    font-size: 12pt;
  }
</style>
