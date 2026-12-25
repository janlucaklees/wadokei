<script lang="ts">
	import { DESIGNS, type Design } from '../lib/appearance';
	import { designText, m } from '../lib/i18n';
	import { settings } from '../lib/settings';

	function choose(design: Design): void {
		settings.update((current) => ({ ...current, design }));
	}
</script>

<fieldset class="design-picker">
	<legend>{m.clockFace()}</legend>
	{#each DESIGNS as design (design)}
		<label class="design-picker__option">
			<input
				type="radio"
				name="design"
				value={design}
				checked={$settings.design === design}
				on:change={() => choose(design)}
			/>
			<span>
				<span class="design-picker__title">{designText[design].title()}</span>
				<span class="design-picker__detail">{designText[design].detail()}</span>
			</span>
		</label>
	{/each}
</fieldset>

<style lang="scss">
	.design-picker {
		margin: 0.75rem 0;
		padding: 0;
		border: none;
		text-align: left;

		legend {
			padding: 0;
			margin-bottom: 0.5rem;
			font-weight: 600;
		}

		&__option {
			display: flex;
			gap: 0.6rem;
			align-items: flex-start;
			padding: 0.5rem 0.6rem;
			margin-bottom: 0.4rem;
			border: 1px solid var(--line-color);
			border-radius: 0.5rem;
			cursor: pointer;

			&:has(input:checked) {
				border-color: var(--font-color);
				background-color: color-mix(
					in srgb,
					var(--accent-color) 45%,
					transparent
				);
			}

			input {
				margin-top: 0.3rem;
				accent-color: var(--accent-strong-color);
			}
		}

		&__title {
			display: block;
		}

		&__detail {
			display: block;
			font-size: 0.85em;
			opacity: 0.75;
		}
	}
</style>
