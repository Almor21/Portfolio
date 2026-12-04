import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { MAINTENANCE_MODE } from '@/config/constants';

const MAINTENANCE_PATH = '/maintenance';

export function proxy(request: NextRequest) {
	const isMaintenancePage = request.nextUrl.pathname === MAINTENANCE_PATH;

	if (MAINTENANCE_MODE && !isMaintenancePage) {
		return NextResponse.redirect(new URL(MAINTENANCE_PATH, request.url));
	}

	if (!MAINTENANCE_MODE && isMaintenancePage) {
		return NextResponse.redirect(new URL('/', request.url));
	}

	return NextResponse.next();
}

export const config = {
	// Todo excepto la API, los assets de Next y los archivos de /public
	matcher: ['/((?!api|_next/static|_next/image|.*\\..*).*)'],
};
