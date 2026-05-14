<script>
  let isPopupNavVisible = false;

  function toggleNav() {
    setTimeout(() => {
      isPopupNavVisible = !isPopupNavVisible;
    }, 100);
  }
</script>

<nav class="sticky top-0 z-50 mb-10">
  <div class="">
    <!-- Desktop Navigation (hidden on mobile) -->
    <div class="hidden sm:flex w-full justify-evenly border-b-2 navigation-bar">
      <div class="nav-clickable p-4 text-2xl font-extrabold">
        <div class="block">
          <div>
            <a class="" href="/">home</a>
          </div>
          <hr class="separator my-4 hidden mouse" />
          <div class="">
            <a href="/#fields" class="hidden mouse">fields</a>
          </div>
          <hr class="separator my-4 hidden mouse" />
          <div class="">
            <a href="/#about" class="hidden mouse">about</a>
          </div>
        </div>
      </div>

      <div class="nav-clickable p-4 text-2xl font-extrabold">
        <div class="block">
          <div>
            <a class="" href="/portfolio">portfolio</a>
          </div>
          <hr class="separator my-4 hidden mouse" />
          <div>
            <a href="/portfolio/#projects" class="hidden mouse">projects</a>
          </div>
          <hr class="separator my-4 hidden mouse" />
          <div>
            <a href="/portfolio/#technologies" class="hidden mouse">technologies</a>
          </div>
        </div>
      </div>

      <div class="nav-clickable p-4 text-2xl font-extrabold">
        <a class="" href="/#contact">contact</a>
      </div>
    </div>

    <!-- Mobile Navigation (hidden on desktop) -->
    <div class="sm:hidden flex justify-end mt-4 sticky top-4">
      {#if !isPopupNavVisible}
        <button
          id="burger"
          class="text-3xl font-extrabold  m-2"
          on:click={toggleNav}
        >
          <h1 class="navbuts">&#8801;</h1>
          <!-- <img src={cgLogo} class="w-16" alt="&#9776;" /> -->
        </button>
      {:else}
        <div class="navigation-bar rounded-md text-right text-lg border-2 rounded-lg">
          <div class="m-2">
            <button class="navbuts" on:click={toggleNav}>
              <p class="text-4xl font-extrabold">&times;</p>
            </button>
          </div>
          <hr class="separator" />
          <div class="m-2">
            <a class="navbuts" href="/" on:click={toggleNav}>
              home
            </a>
          </div>
          <div class="m-2">
            <a class="navbuts" href="/#fields" on:click={toggleNav}>
              fields
            </a>
          </div>
          <div class="m-2">
            <a class="navbuts" href="/#about" on:click={toggleNav}>
              about
            </a>
          </div>
          <hr class="separator" />
          <div class="m-2">
            <a class="navbuts" href="/portfolio" on:click={toggleNav}>
              portfolio
            </a>
          </div>
          <div class="m-2">
            <a class="navbuts" href="/portfolio/#projects" on:click={toggleNav}>
              projects
            </a>
          </div>
          <div class="m-2">
            <a class="navbuts" href="/portfolio/#technologies" on:click={toggleNav}>
              technologies
            </a>
          </div>
          <hr class="separator" />
          <div class="m-2">
            <a class="navbuts" href="/#contact" on:click={toggleNav}>contact</a>
          </div>
        </div>
      {/if}
    </div>
  </div>
</nav>

<style>
  a {
    text-decoration: none;
  }

  .nav-clickable {
    color: var(--primary-clickable);
  }

  .navigation-bar {
    background-color: var(--primary-bg);
    border-color: var(--primary-clickable);
    color: var(--primary-clickable);
  }

  .navbuts {
    color: var(--primary-clickable);
    font-weight: bolder ;
  }

  .separator {
    border-width: 0.1rem;
    color: var(--primary-clickable);
  }

  .nav-clickable:hover .mouse {
    display: block;
  }
  
</style>
