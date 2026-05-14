<script>
  export let text = "0";
</script>

<div
  class="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4
    border-solid border-2 border-[rgb(185,190,215)]"
>
  <span class="text-2xl font-bold text-[rgb(0,0,80)]">
    <slot>
      {text}
    </slot>
  </span>
</div>
