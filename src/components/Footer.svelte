<script>
  const github = "https://github.com/christos-golsouzidis";
  const linkedin = "https://www.linkedin.com/in/christos-golsouzidis";
  const mail = "mailto:christos.golsouzidis@gmail.com";
  import i_github from "@/info_github.png";
  import i_linkedin from "@/info_linkedin.png";
  import i_mail from "@/info_mail.png";
  import qr from "@/qr-code.png";
</script>

<footer class="cgplain py-16 text-xl mb-16">
  <div id="contact" class="container mx-auto text-center">
    <h2 class="text-3xl font-bold">contact</h2>
    <div class="flex justify-evenly my-8 text-xl">
      <div class="border-solid border-white border-2 rounded-md">
        <a class="" href={github} target="_blank">
          <div class="-z-10 border-4 border-[rgb(160,80,0)] w-12 rounded-sm">
            <img src={i_github} alt=""/>
          </div>
        </a>
      </div>
      <div class="border-solid border-white border-2 rounded-md">
        <a class="" href={linkedin} target="_blank">
          <div class="-z-10 border-4 border-[rgb(160,80,0)] w-12 rounded-sm">
            <img src={i_linkedin} alt=""/>
          </div>
        </a>
      </div>
      <div class="border-solid border-white border-2 rounded-md">
        <a class="" href={mail} target="_blank">
          <div class="-z-10 border-4 border-[rgb(160,80,0)] w-12 rounded-sm">
            <img src={i_mail} alt=""/>
          </div>
        </a>
      </div>
    </div>
    <div class="justify-center w-40 my-18 mx-auto">
      <img src={qr} alt="(CG-logo)" />
      <h5 class="text-sm font-light mt-6">
        view this site on other devices
      </h5>
    </div>
  </div>
</footer>
