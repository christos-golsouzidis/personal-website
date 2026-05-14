<script>
    export let items;
</script>

<div class="">
  <ul class="mx-8 list-disc">
      <li class="clickable underline px-2 my-1">
        <a href={"/portfolio/" + items.link}>{items.text}</a>
      </li>
  </ul>
</div>
