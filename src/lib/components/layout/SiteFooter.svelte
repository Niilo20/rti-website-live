<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { contactEmail, contactPhone } from '#lib/contact.ts';
	import { navigation } from '#lib/utils/navigation.ts';

	function isCurrent(href: (typeof navigation)[number]['href']) {
		return !page.error && page.route.id === href;
	}
</script>

<footer class="bg-rti-dark text-rti-text-inverse">
	<div class="mx-auto max-w-[2400px] py-12 sm:py-14 lg:py-16">
		<div class="content-width">
			<div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-12">
				<div class="min-w-0 wrap-anywhere">
					<a
						class="inline-flex min-h-11 items-center"
						href={resolve('/')}
						aria-label="Rakennustyö Immonen – etusivu"
					>
						<img
							class="h-9 w-auto sm:h-10 lg:h-11"
							src="/brand/rakennustyo-immonen-logo-teksti.svg"
							alt=""
						/>
					</a>
				</div>
				<nav class="min-w-0 wrap-anywhere" aria-label="Alatunnisteen navigaatio">
					<ul class="grid gap-1">
						{#each navigation as item (item.href)}
							<li>
								<a
									class="inline-flex min-h-10 items-center text-sm font-semibold tracking-wide aria-[current=page]:underline aria-[current=page]:decoration-rti-border-subtle aria-[current=page]:underline-offset-8"
									href={resolve(item.href)}
									aria-current={isCurrent(item.href) ? 'page' : undefined}>{item.label}</a
								>
							</li>
						{/each}
					</ul>
				</nav>
				<div class="min-w-0 wrap-anywhere">
					<h2 class="font-sans text-sm font-semibold tracking-wide">YHTEYSTIEDOT</h2>
					<p class="mt-4 leading-relaxed">
						Puhelin:
						<a
							href={`tel:${contactPhone.number}`}
							class="underline decoration-rti-border-subtle/50 underline-offset-4 hover:text-rti-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rti-surface"
						>
							{contactPhone.display}
						</a>
					</p>
					<p class="mt-3 max-w-prose text-sm leading-relaxed">
						Sähköposti:
						<a
							href={`mailto:${contactEmail.address}`}
							class="underline decoration-rti-border-subtle/50 underline-offset-4 hover:text-rti-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rti-surface"
						>
							{contactEmail.address}
						</a>
					</p>
				</div>
			</div>
			<p
				class="mt-10 border-t border-rti-border-subtle/25 pt-6 text-sm leading-relaxed text-rti-surface-alt"
			>
				&copy; {new Date().getFullYear()} Rakennustyö Immonen · Y-tunnus 1618341-1
			</p>
			<a
				class="mt-2 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
				href={resolve('/saavutettavuusseloste')}
				aria-current={!page.error && page.route.id === '/saavutettavuusseloste'
					? 'page'
					: undefined}
			>
				Saavutettavuusseloste
			</a>
		</div>
	</div>
</footer>
