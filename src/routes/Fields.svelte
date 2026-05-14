<script>
  // @ts-nocheck

  import Box from "@/components/Box.svelte";
  import Gotobutton from "@/components/Gotobutton.svelte";
</script>

<section id="fields" class="pt-24">
  <div class="mx-auto">
    <h2 class="text-3xl font-bold text-center mb-12">fields of development</h2>
    <p class="my-10">
      Having professional experience in a wide range of fields allows for a more
      comprehensive understanding of the unique challenges and opportunities
      that arise in different domains, enabling the development of tailored
      solutions that effectively address specific needs and drive innovation
      across various industries.
    </p>
    <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
      <Box img="/icons/gpt_nn.png" width="w-128" border="border-3 rounded-lg">
        <span slot="title">data science / machine learning</span>
        <span slot="text">
          <ul class="list-disc list-inside">
            <li>recommendation systems</li>
            <li>natural language processing (NLP)</li>
            <li>computer vision</li>
            <li>RAG applications</li>
            <li>predictive modeling</li>
            <li>clustering & segmentation</li>
            <li>generative-content applications</li>
          </ul>
        </span>
      </Box>
      <Box img="/icons/gpt_db.png" width="w-128 " border="border-3 rounded-lg">
        <span slot="title">data engineering / back-end</span>
        <span slot="text">
          <ul class="list-disc list-inside">
            <li>API development & integration</li>
            <li>database design & management</li>
            <li>on-prem & cloud services</li>
            <li>microservices architecture & containerization</li>
            <li>data pipelines & ETL processes</li>
            <li>authentication & authorization</li>
          </ul>
        </span>
      </Box>
      <Box img="/icons/gpt_it.png" width="w-128" border="border-3 rounded-lg">
        <span slot="title">front-end / desktop</span>
        <span slot="text">
          <ul class="list-disc list-inside">
            <li>responsive web design</li>
            <li>single page applications (SPA)</li>
            <li>progressive web apps (PWA)</li>
            <li>UI/UX design principles</li>
            <li>cross-platform applications</li>
            <li>desktop / native applications</li>
            <li>performance optimization</li>
          </ul>
        </span>
      </Box>
      <div class="md:block lg:hidden hidden">
        <div class="flex justify-center mt-10">
          <p class="m-4">
            Discover the diverse project portfolio to see how ideas are realized
            to complete software solutions.
          </p>
        </div>
        <div class="flex justify-center px-10 py-4">
          <Gotobutton cglink="/portfolio" />
        </div>
      </div>
    </div>
    <div class="lg:block md:hidden block">
      <div class="flex justify-center mt-10">
        <p class="m-4">
          Discover the diverse project portfolio to see how ideas are realized
          to complete software solutions.
        </p>
      </div>
      <div class="flex justify-center px-10 py-4">
        <Gotobutton cglink="/portfolio" />
      </div>
    </div>
  </div>
</section>

<style>
  li {
    color: var(--primary-text);
  }
</style>
