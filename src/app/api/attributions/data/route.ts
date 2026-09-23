import { readDBAttributions } from '@/utils/dataHandler';

export const dynamic = 'force-static';

export function GET() {
	const {data} = readDBAttributions();

	return new Response(JSON.stringify(data), {
		headers: {
			'Content-Type': 'application/json',
		},
		status: 200,
	});
}
