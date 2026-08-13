import { fail, type Actions } from '@sveltejs/kit';
import { createInquiry } from '$lib/server/database';

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const name = String(data.get('name') ?? '').trim();
		const email = String(data.get('email') ?? '').trim();
		const message = String(data.get('message') ?? '').trim();
		if (!name || !email || !message || !email.includes('@'))
			return fail(400, { inquiryError: '请填写完整且有效的联系信息。' });
		createInquiry({ name, email, message });
		return { inquirySuccess: true };
	}
};
