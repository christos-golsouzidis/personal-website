<script>
  import Box from "../../components/Box.svelte";
  let frontEndTechs = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "TailwindCSS",
    "Bootstrap",
    "jQuery",
    "Svelte",
  ];
  let backEndTechs = [
    "NodeJs",
    "ExpressJs",
    ".NET",
    "C#",
    "FastAPI",
    "Flask",
    "PostgreSQL",
    "QDrant",
    "Docker",
    "Podman",
  ];
  let dataScienceTechs = [
    "Python",
    "Scikit-learn",
    "Transformers",
    "TensorFlow",
    "PyTorch",
    "Keras",
    "NumPy",
    "OpenCV",
  ];
  let dataAnalysisTechs = [
    "Python",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Metabase",
    "Power BI",
  ];
  let dataEngineeringTechs = [
    "Python",
    "Airflow",
    "Terraform",
    "Spark",
    "dlt",
    "dbt",
    "AWS",
    "GCP",
  ];
  let desktopDevTechs = [
    "ElectronJs",
    "C#",
    ".NET",
    "WPF",
    "WinForms",
    "Qt",
    "wxWidgets",
    "C++",
    "Assembly x86/x64",
  ];
</script>

<section id="technologies" class="py-16">
  <div class="mx-auto">
    <h2 class="text-3xl text-center font-bold mb-12">technologies</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <Box img="/icons/icon_ds.png">
        <span slot="title">data science</span>
        <span slot="text">
          <div class="flex flex-wrap">
            {#each dataScienceTechs as tech}
              <div
                class="bg-[#e4e7f2] text-[rgb(0,0,196)] px-2 m-2 rounded-md font-medium text-sm"
              >
                {tech}
              </div>
            {/each}
          </div>
        </span>
      </Box>
      <Box img="/icons/icon_be.png">
        <span slot="title">backend</span>
        <span slot="text">
          <div class="flex flex-wrap">
            {#each backEndTechs as tech}
              <div
                class="bg-[#e4e7f2] text-[rgb(0,0,196)] px-2 m-2 rounded-md font-medium text-sm"
              >
                {tech}
              </div>
            {/each}
          </div>
        </span>
      </Box>
      <Box img="/icons/icon_de.png">
        <span slot="title">data engineering</span>
        <span slot="text">
          <div class="flex flex-wrap">
            {#each dataEngineeringTechs as tech}
              <div
                class="bg-[#e4e7f2] text-[rgb(0,0,196)] px-2 m-2 rounded-md font-medium text-sm"
              >
                {tech}
              </div>
            {/each}
          </div>
        </span>
      </Box>
      <Box img="/icons/icon_da.png">
        <span slot="title">data analysis</span>
        <span slot="text">
          <div class="flex flex-wrap">
            {#each dataAnalysisTechs as tech}
              <div
                class="bg-[#e4e7f2] text-[rgb(0,0,196)] px-2 m-2 rounded-md font-medium text-sm"
              >
                {tech}
              </div>
            {/each}
          </div>
        </span>
      </Box>
      <Box img="/icons/icon_fe.png">
        <span slot="title">frontend</span>
        <span slot="text">
          <div class="flex flex-wrap">
            {#each frontEndTechs as tech}
              <div
                class="bg-[#e4e7f2] text-[rgb(0,0,196)] px-2 m-2 rounded-md font-medium text-sm"
              >
                {tech}
              </div>
            {/each}
          </div>
        </span>
      </Box>
      <Box img="/icons/icon_xn.png">
        <span slot="title">native / cross platform</span>
        <span slot="text">
          <div class="flex flex-wrap">
            {#each desktopDevTechs as tech}
              <div
                class="bg-[#e4e7f2] text-[rgb(0,0,196)] px-2 m-2 rounded-md font-medium text-sm"
              >
                {tech}
              </div>
            {/each}
          </div>
        </span>
      </Box>
    </div>
  </div>
</section>
