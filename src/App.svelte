<script lang="ts">
	import { onMount } from 'svelte';

	import Wadokei from './components/Wadokei.svelte';

	let time = new Date();
	let longitude = 0;
	let latitude = 0;

	onMount(() => {
		const interval = setInterval(() => {
			time = new Date();
		}, 1000);

		return () => clearInterval(interval);
	});

	function setLocation(): void {
		navigator.geolocation.getCurrentPosition((position) => {
			latitude = position.coords.latitude;
			longitude = position.coords.longitude;
		});
	}
</script>

<main>
	<Wadokei {time} {latitude} {longitude} />
</main>

<button on:click={setLocation}>set location</button>

<style lang="scss">
</style>
