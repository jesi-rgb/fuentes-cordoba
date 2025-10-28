<script lang="ts">
	import maplibregl from 'maplibre-gl';
	import 'maplibre-gl/dist/maplibre-gl.css';
	import { mount, onMount } from 'svelte';
	import MapPopup from './MapPopup.svelte';

	let map: maplibregl.Map | null = $state(null);
	let popup: maplibregl.Popup | null = $state(null);
	let container: HTMLElement | null = $state(null);

	function renderPopup(
		e:
			| (maplibregl.MapMouseEvent & {
					features?: maplibregl.MapGeoJSONFeature[];
			  } & Object)
			| (maplibregl.MapTouchEvent & {
					features?: maplibregl.MapGeoJSONFeature[];
			  } & Object)
	) {
		if (!map || !e.features || e.features.length === 0) return;

		const feature = e.features[0];
		if (feature.geometry.type !== 'Point') return;

		const coordinates = feature.geometry.coordinates.slice() as [number, number];
		const nombre = feature.properties?.name || 'Unknown';
		const desc = feature.properties?.Descripcion || 'Unknown';

		container = document.createElement('div');
		mount(MapPopup as any, { target: container, props: { comName: nombre, desc } });

		popup = new maplibregl.Popup().setLngLat(coordinates).setDOMContent(container).addTo(map);
	}

	onMount(async () => {
		const response = await fetch('/api/fountains');
		const fountains = await response.json();

		map = new maplibregl.Map({
			container: 'map',
			style: '/freemap.json',
			center: [-4.7775794, 37.877832],
			zoom: 13
		});

		map.on('load', () => {
			if (!map) return;

			map.addSource('fountains', {
				type: 'geojson',
				data: fountains
			});

			map.addLayer({
				id: 'fountains',
				type: 'circle',
				source: 'fountains',
				paint: {
					'circle-radius': 6,
					'circle-color': '#0066CC',
					'circle-stroke-width': 1,
					'circle-stroke-color': '#fff'
				}
			});

			map.on('mouseenter', 'fountains', (e) => {
				renderPopup(e);
			});

			map.on('touchstart', 'fountains', (e) => {
				renderPopup(e);
			});

			map.on('mouseleave', 'fountains', () => {
				if (map) map.getCanvas().style.cursor = '';
				popup?.remove();
				// if (container) document.removeChild(container);
			});
		});
	});
</script>

<div id="map" class="h-[100vh] w-full border"></div>
