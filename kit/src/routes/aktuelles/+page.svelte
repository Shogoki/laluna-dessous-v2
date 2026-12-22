<script lang="ts">
  import PageSection from "#lib/components/PageSection.svelte";
  export let data;
</script>

<main>
  <PageSection page={data.page} />
  {#each data.posts as post, idx}
    <PageSection page={post} showDate light={idx % 2 === 0} />
  {/each}
</main>
