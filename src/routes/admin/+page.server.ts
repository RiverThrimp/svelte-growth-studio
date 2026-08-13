import { fail, redirect, type Actions } from '@sveltejs/kit';
import { getLeads, updateLeadStatus } from '$lib/server/database';
import type { LeadStatus } from '$lib/data/studio';
import type { PageServerLoad } from './$types';

const statuses: LeadStatus[] = ['新线索', '已沟通', '方案中', '已成交'];
export const load: PageServerLoad = ({ locals }) => {
	if (!locals.user) throw redirect(303, '/login');
	return { leads: getLeads(), email: locals.user.email };
};
export const actions: Actions = {
	updateStatus: async ({ request }) => {
		const form = await request.formData();
		const id = String(form.get('id') ?? '');
		const status = String(form.get('status') ?? '') as LeadStatus;
		if (!id || !statuses.includes(status)) return fail(400, { updateError: '无法更新线索状态。' });
		updateLeadStatus(id, status);
		return { updateSuccess: true };
	}
};
