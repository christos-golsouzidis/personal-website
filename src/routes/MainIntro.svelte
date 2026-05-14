<script>
  import Circle from "../components/Circle.svelte";
</script>

<section id="mainintro" class="pt-24">
  <div class="container mx-auto">
    <!-- Main value proposition -->
    <div class="mb-12">
      <h2 class="text-3xl font-bold text-center mb-12">
        from concept to completion
      </h2>
      <p class="text-md">
        Bridging the gap between AI and software development to deliver complete
        end-to-end solutions that meet both technical and business requirements.
      </p>
    </div>

    <div class="grid md:grid-cols-3 gap-8 my-12">
      <div>
        <Circle>1</Circle>
        <h2 class="text-xl font-bold my-4 text-center text-[rgb(0,0,60)]">
          AI-First Approach
        </h2>
        <p>
          Development and testing of machine learning modules for integration
          into applications, microservices, and APIs.
        </p>
      </div>

      <div>
        <Circle>2</Circle>
        <h2 class="text-xl font-bold my-4 text-center text-[rgb(0,0,60)]">
          Full-Stack Expertise
        </h2>
        <p>
          Development of end-to-end solutions, from backend services to frontend
          interfaces, ensuring seamless integration of AI tools that provide an
          intuitive user experience.
        </p>
      </div>

      <div>
        <Circle>3</Circle>
        <h2 class="text-xl font-bold my-4 text-center text-[rgb(0,0,60)]">
          Production-Ready
        </h2>
        <p>
          Production-ready code and deployment strategies, ensuring that
          applications are robust, scalable, and maintainable in real-world
          environments.
        </p>
      </div>
    </div>
  </div>
</section>

<style>
</style>
