export async function GET() {
	const response = await fetch(
		'https://datosabiertos.cordoba.es/ckan/dataset/b9b9e2bd-3b1f-46b4-84b1-386e88fe5266/resource/48ebe3e7-923c-40b4-aba8-140bb8c13579/download/fuentes-de-agua.geojson'
	);
	const data = await response.json();
	return new Response(JSON.stringify(data), {
		headers: {
			'Content-Type': 'application/json'
		}
	});
}
