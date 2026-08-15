import { fail, redirect, type Actions } from '@sveltejs/kit';
import {
	authConfigurationError,
	createSession,
	isValidAdmin,
	sessionCookie
} from '$lib/server/auth';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const configurationError = authConfigurationError();
		if (configurationError) return fail(503, { loginError: configurationError });
		const data = await request.formData();
		const email = String(data.get('email') ?? '').trim();
		const password = String(data.get('password') ?? '');
		if (!isValidAdmin(email, password)) return fail(400, { loginError: '邮箱或密码不正确。' });
		cookies.set(sessionCookie.name, createSession(email), {
			path: '/',
			maxAge: sessionCookie.maxAge,
			httpOnly: true,
			sameSite: 'lax',
			secure: sessionCookie.secure
		});
		throw redirect(303, '/admin');
	}
};
