<script>
  import "@/app.css";
  import Navbar from "../components/Navbar.svelte";
</script>

<section class="mx-8">
  <div class="max-w-5xl md:mx-auto ">
    <Navbar></Navbar>
    <slot />
  </div>
</section>
