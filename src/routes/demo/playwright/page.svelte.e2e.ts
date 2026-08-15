import { expect, test } from '@playwright/test';

test('a visitor can submit an inquiry from the studio home page', async ({ page }) => {
	await page.goto('/');

	await expect(page.getByRole('heading', { name: /让好产品/ })).toBeVisible();
	await page.getByLabel('怎么称呼你？').fill('陈小明');
	await page.getByLabel('工作邮箱').fill('chen@example.com');
	await page.getByLabel('想一起解决什么？').fill('我们想为新产品建立内容系统。');
	await page.getByRole('button', { name: /发送想法/ }).click();

	await expect(page.getByRole('status')).toContainText('已收到你的想法');
});

test('the admin can filter leads and update a lead status', async ({ page }) => {
	await page.goto('/admin');
	await expect(page.getByRole('heading', { name: 'Welcome back.' })).toBeVisible();
	await page.getByLabel('Email').fill('admin@morrow.studio');
	await page.getByLabel('Password').fill('change-this-before-sharing');
	await page.getByRole('button', { name: 'Sign in →' }).click();
	await expect(page.getByRole('heading', { name: /早上好/ })).toBeVisible();

	await page.getByRole('button', { name: '新线索', exact: true }).click();
	await expect(page.getByRole('cell', { name: 'Layer One' })).toBeVisible();
	await expect(page.getByRole('cell', { name: 'Northstar Labs' })).not.toBeVisible();

	await page
		.getByRole('row')
		.filter({ hasText: 'Layer One' })
		.getByRole('button', { name: '查看 →' })
		.click();
	await page.getByLabel('更新状态').selectOption('已沟通');
	await page.getByRole('button', { name: '保存并关闭' }).click();
	await expect(
		page.getByRole('row').filter({ hasText: 'Layer One' }).getByText('已沟通')
	).toBeVisible();
});

test('the protected console redirects visitors and rejects invalid credentials', async ({
	page
}) => {
	await page.goto('/admin');
	await expect(page).toHaveURL(/\/login$/);
	await page.getByLabel('Email').fill('admin@morrow.studio');
	await page.getByLabel('Password').fill('not-the-demo-password');
	await page.getByRole('button', { name: 'Sign in →' }).click();
	await expect(page.getByRole('alert')).toContainText('邮箱或密码不正确');
});
