<script>
  export let title = '';
</script>

<div class="paragraph">
  <slot name="title">
    <h2 class="text-xl my-4">
      {title}
    </h2>
  </slot>
  <slot>
    <p class="text-md text-gray-900">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
      veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
      commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
      velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
      cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id
      est laborum.
    </p>
  </slot>
</div>
