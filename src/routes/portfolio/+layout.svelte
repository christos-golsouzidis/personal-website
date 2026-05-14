<script>
	import '@/app.css';
    import Navbar from '../../components/Navbar.svelte';
	
</script>


<section>
	<slot/>
</section>


<style>

:global(
.portfolio h1) {
  text-align: center;
  font-size: 1.8rem;
  font-weight: 600;
  color: rgb(0, 0, 128);
}

:global(
.portfolio h2) {
  color: rgb(0, 0, 128);
  font-size: 1.3rem;
  font-weight: 600;
  margin: 1rem 0 1rem 0;
}

:global(
.portfolio h3) {
  color: rgb(0, 0, 80);
  font-size: 1.1rem;
  font-weight: 600;
  margin: 1rem 0 1rem 0;
}

:global(
.portfolio ol) {
  list-style: decimal inside;
  margin-bottom: 1rem;
}

:global(
.portfolio ul) {
  list-style: disc inside;
  margin-bottom: 1rem;
}

:global(
.portfolio pre) {
  border: 1px solid #ffffff;
  border-radius: 6px;
  padding: 16px;
  background-color: #f0f0f8;
  font-family: 'SFMono-Regular', 'Consolas', 'Liberation Mono', 'Menlo', monospace;
  font-size: 0.875rem;
  line-height: 1.45;
  overflow: auto;
  white-space: pre;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
}

:global(
.portfolio code) {
  background-color: #e4e8f0;
  color: rgb(0,0,128);
}

:global(
.portfolio pre > code) {
  background-color: transparent;
  color: black;
  border: none;
  padding: 0;
  margin: 0;
  border-radius: 0;
}

:global(
.portfolio blockquote) {
  background-color: #e4e8f0;
  border: 1px solid rgb(255, 255, 255);
  font-size: 0.875rem;
  padding: 16px;
}

:global(
.portfolio table) {
  border: 2px solid rgb(255, 255, 255);
  overflow-x: auto;
}

:global(
.portfolio table thead th){
  border: 1px solid rgb(255, 255, 255);
  padding: 0.2rem 0.6rem;
  color: rgb(0, 0, 80);
}

:global(
.portfolio table tbody td){
  border: 1px solid rgb(255, 255, 255);
  padding: 0.2rem 0.6rem;
  white-space: pre;
}

:global(
.portfolio a) {
  color: var(--primary-clickable-hover);
  text-underline-offset: 0.2rem;
  text-decoration: underline;
}

:global(
.portfolio .keyword) { color: #652792; }
:global(
.portfolio .string) { color: #53240e; }
:global(
.portfolio .triple-quoted-string) { color: #5d5d1e; }
:global(
.portfolio .comment) { color: #0c4516; }
:global(
.portfolio .function) { color: #230f49; }
:global(
.portfolio .number) { color: #125052; }
:global(
.portfolio .punctuation) { color: rgb(0, 51, 255)}
:global(
.portfolio .operator) { color: rgb(0, 51, 255)}


</style>