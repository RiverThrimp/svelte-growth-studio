import type { Handle } from '@sveltejs/kit';
import { sessionCookie, verifySession } from '$lib/server/auth';
export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = verifySession(event.cookies.get(sessionCookie.name));
	return resolve(event);
};
