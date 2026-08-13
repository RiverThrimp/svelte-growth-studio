import { createHmac, timingSafeEqual } from 'node:crypto';
import { env } from '$env/dynamic/private';

const cookieName = 'morrow_session';
const maxAge = 60 * 60 * 24 * 7;
const config = () => ({
	email: env.ADMIN_EMAIL ?? 'admin@morrow.studio',
	password: env.ADMIN_PASSWORD ?? 'change-this-before-sharing',
	secret: env.SESSION_SECRET ?? 'local-development-secret-change-before-sharing'
});
const sign = (value: string) =>
	createHmac('sha256', config().secret).update(value).digest('base64url');

export function isValidAdmin(email: string, password: string) {
	const settings = config();
	return (
		email === settings.email &&
		timingSafeEqual(Buffer.from(password), Buffer.from(settings.password))
	);
}
export function createSession(email: string) {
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
	return email === config().email ? { email } : null;
}
export const sessionCookie = { name: cookieName, maxAge };
