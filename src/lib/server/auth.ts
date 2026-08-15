import { createHmac, timingSafeEqual } from 'node:crypto';
import { env } from '$env/dynamic/private';

const cookieName = 'morrow_session';
const maxAge = 60 * 60 * 24 * 7;
const isProduction = env.NODE_ENV === 'production';

type AuthConfig = { email: string; password: string; secret: string };

function config(): AuthConfig | null {
	const email = env.ADMIN_EMAIL;
	const password = env.ADMIN_PASSWORD;
	const secret = env.SESSION_SECRET;

	if (isProduction && (!email || !password || !secret)) return null;

	return {
		email: email ?? 'admin@morrow.studio',
		password: password ?? 'change-this-before-sharing',
		secret: secret ?? 'local-development-secret-change-before-sharing'
	};
}

export function authConfigurationError() {
	return config()
		? null
		: 'The demo administrator is not configured. Set the required environment variables.';
}

const sign = (value: string) =>
	createHmac('sha256', config()?.secret ?? '')
		.update(value)
		.digest('base64url');

export function isValidAdmin(email: string, password: string) {
	const settings = config();
	if (!settings) return false;
	const providedPassword = Buffer.from(password);
	const configuredPassword = Buffer.from(settings.password);
	if (providedPassword.length !== configuredPassword.length) return false;
	return email === settings.email && timingSafeEqual(providedPassword, configuredPassword);
}
export function createSession(email: string) {
	if (!config()) throw new Error('Admin authentication is not configured.');
	const payload = `${Buffer.from(email).toString('base64url')}.${Date.now() + maxAge * 1000}`;
	return `${payload}.${sign(payload)}`;
}
export function verifySession(value?: string) {
	if (!value) return null;
	const [encodedEmail, expiresAt, signature] = value.split('.');
	const email = encodedEmail ? Buffer.from(encodedEmail, 'base64url').toString() : '';
	if (!email || !expiresAt || !signature || Number(expiresAt) < Date.now()) return null;
	const expected = sign(`${encodedEmail}.${expiresAt}`);
	if (
		signature.length !== expected.length ||
		!timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
	)
		return null;
	return email === config()?.email ? { email } : null;
}
export const sessionCookie = { name: cookieName, maxAge, secure: isProduction };
