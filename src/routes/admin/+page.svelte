<script lang="ts">
	import { resolve } from '$app/paths';
	import BrandMark from '$lib/components/BrandMark.svelte';
	import { type Lead, type LeadStatus } from '$lib/data/studio';

	const filters: Array<'全部' | LeadStatus> = ['全部', '新线索', '已沟通', '方案中', '已成交'];
	let { data } = $props();
	let leads = $derived<Lead[]>(data.leads.map((lead) => ({ ...lead })));
	let activeFilter = $state<'全部' | LeadStatus>('全部');
	let search = $state('');
	let activeLeadId = $state<string | null>(null);

	let filteredLeads = $derived(
		leads.filter((lead) => {
			const matchesFilter = activeFilter === '全部' || lead.status === activeFilter;
			const query = search.trim().toLowerCase();
			return (
				matchesFilter &&
				(!query || `${lead.company} ${lead.contact} ${lead.source}`.toLowerCase().includes(query))
			);
		})
	);
	let activeLead = $derived(leads.find((lead) => lead.id === activeLeadId));

	async function updateStatus(id: string, status: LeadStatus) {
		leads = leads.map((lead) => (lead.id === id ? { ...lead, status, updatedAt: '刚刚' } : lead));
		activeFilter = '全部';
		const form = new FormData();
		form.set('id', id);
		form.set('status', status);
		const response = await fetch('?/updateStatus', { method: 'POST', body: form });
		if (!response.ok) leads = data.leads.map((lead) => ({ ...lead }));
	}

	function statusClass(status: LeadStatus) {
		return status.replace('新', 'new-').replace('已', 'done-').replace('方案', 'proposal-');
	}

	function closeIfBackdrop(event: MouseEvent) {
		if (event.target === event.currentTarget) activeLeadId = null;
	}
</script>

<svelte:head
	><title>Studio Console — Morrow.</title><meta name="robots" content="noindex" /></svelte:head
>

<div class="admin-shell">
	<aside class="sidebar">
		<BrandMark />
		<nav aria-label="后台导航">
			<a class="active" href={resolve('/admin')}><span>▦</span> 概览</a><a href="#leads"
				><span>◌</span> 线索 <b>{leads.filter((lead) => lead.status === '新线索').length}</b></a
			><a href="#content"><span>□</span> 内容库</a><a href="#settings"><span>⚙</span> 设置</a>
		</nav>
		<div class="account">
			<span class="avatar">F</span>
			<div><strong>Feng Q.</strong><small>Owner</small></div>
			<button aria-label="账户菜单">•••</button>
		</div>
	</aside>

	<main class="dashboard-main">
		<header class="dashboard-header">
			<div>
				<p class="admin-kicker">TUESDAY, 13 AUGUST</p>
				<h1>早上好，Feng<span>.</span></h1>
			</div>
			<a href={resolve('/')} class="view-site">查看网站 ↗</a>
		</header>
		<section class="metric-grid" aria-label="核心数据">
			<div class="metric-card">
				<span>本月新线索</span><strong>24</strong>
				<p class="positive">↑ 18.2% <i>较上月</i></p>
			</div>
			<div class="metric-card">
				<span>进行中项目</span><strong>06</strong>
				<p>3 个在本周有更新</p>
			</div>
			<div class="metric-card feature">
				<span>预计管道金额</span><strong>¥286k</strong>
				<p class="positive">↑ 12.7% <i>较上月</i></p>
				<div class="mini-chart" aria-hidden="true">
					<i></i><i></i><i></i><i></i><i></i><i></i><i></i>
				</div>
			</div>
		</section>

		<section id="leads" class="leads-section">
			<div class="section-title">
				<div>
					<p class="admin-kicker">PIPELINE</p>
					<h2>最新线索</h2>
				</div>
				<button class="add-button" onclick={() => alert('演示版本：新建线索会在接入数据库后启用。')}
					>＋ 添加线索</button
				>
			</div>
			<div class="lead-toolbar">
				<div class="filter-group" aria-label="线索状态筛选">
					{#each filters as filter (filter)}<button
							class:chosen={activeFilter === filter}
							onclick={() => (activeFilter = filter)}>{filter}</button
						>{/each}
				</div>
				<label class="search"
					><span>⌕</span><input
						bind:value={search}
						placeholder="搜索线索"
						aria-label="搜索线索"
					/></label
				>
			</div>
			<div class="lead-table-wrap">
				<table>
					<thead
						><tr
							><th>公司 / 联系人</th><th>来源</th><th>预算</th><th>状态</th><th>更新于</th><th
								><span class="sr-only">操作</span></th
							></tr
						></thead
					><tbody
						>{#each filteredLeads as lead (lead.id)}<tr
								><td><strong>{lead.company}</strong><small>{lead.contact}</small></td><td
									>{lead.source}</td
								><td>{lead.budget}</td><td
									><span class="status {statusClass(lead.status)}">{lead.status}</span></td
								><td>{lead.updatedAt}</td><td
									><button class="detail-button" onclick={() => (activeLeadId = lead.id)}
										>查看 →</button
									></td
								></tr
							>{:else}<tr
								><td class="empty" colspan="6">没有符合条件的线索。试试调整筛选条件。</td></tr
							>{/each}</tbody
					>
				</table>
			</div>
		</section>

		<section id="content" class="bottom-grid">
			<article class="activity-card">
				<p class="admin-kicker">RECENT ACTIVITY</p>
				<h2>正在发生</h2>
				<ul>
					<li>
						<span class="activity-dot lime-dot"></span>
						<p><b>Northstar Labs</b> 查看了方案 <small>12 分钟前</small></p>
					</li>
					<li>
						<span class="activity-dot violet-dot"></span>
						<p>你发布了 <b>「内容系统的 3 个误区」</b> <small>2 小时前</small></p>
					</li>
					<li>
						<span class="activity-dot orange-dot"></span>
						<p><b>Fieldnote</b> 项目状态已更新 <small>昨天</small></p>
					</li>
				</ul>
			</article>
			<article class="next-card">
				<p class="admin-kicker">NEXT UP</p>
				<h2>把好想法<br />变成下一步。</h2>
				<a href="mailto:hello@morrow.studio">写一封跟进邮件 ↗</a>
			</article>
		</section>
	</main>

	{#if activeLead}
		<div class="modal-backdrop" role="presentation" onclick={closeIfBackdrop}>
			<div class="lead-modal" role="dialog" aria-modal="true" aria-labelledby="lead-title">
				<button class="close" aria-label="关闭详情" onclick={() => (activeLeadId = null)}>×</button>
				<p class="admin-kicker">{activeLead.id}</p>
				<h2 id="lead-title">{activeLead.company}</h2>
				<p class="contact-name">联系人：{activeLead.contact}</p>
				<dl>
					<div>
						<dt>来源</dt>
						<dd>{activeLead.source}</dd>
					</div>
					<div>
						<dt>预算</dt>
						<dd>{activeLead.budget}</dd>
					</div>
					<div>
						<dt>最后更新</dt>
						<dd>{activeLead.updatedAt}</dd>
					</div>
				</dl>
				<label
					>更新状态<select
						value={activeLead.status}
						onchange={(event) =>
							updateStatus(
								activeLead.id,
								(event.currentTarget as HTMLSelectElement).value as LeadStatus
							)}
						>{#each filters.slice(1) as status (status)}<option>{status}</option>{/each}</select
					></label
				><button class="modal-save" onclick={() => (activeLeadId = null)}>保存并关闭</button>
			</div>
		</div>
	{/if}
</div>

<style>
	.admin-shell {
		min-height: 100vh;
		display: grid;
		grid-template-columns: 240px 1fr;
		background: #f6f5f1;
		color: #252620;
	}
	.sidebar {
		background: #20221f;
		color: #f5f3ee;
		padding: 25px 18px 18px;
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}
	.sidebar :global(.brand) {
		color: #fff;
		padding: 0 7px;
	}
	.sidebar :global(.brand-mark) {
		background: #d9ff44;
		color: #20221f;
	}
	.sidebar nav {
		margin-top: 54px;
		display: grid;
		gap: 6px;
	}
	.sidebar nav a {
		border-radius: 6px;
		color: #aeb0a7;
		padding: 11px 10px;
		font-size: 14px;
	}
	.sidebar nav a span {
		display: inline-block;
		margin-right: 10px;
		width: 15px;
		color: #b3dc2b;
	}
	.sidebar nav a.active,
	.sidebar nav a:hover {
		color: #f5f3ee;
		background: #33352f;
	}
	.sidebar nav b {
		float: right;
		font: 11px 'DM Mono';
		background: #4a4c44;
		padding: 2px 6px;
		border-radius: 99px;
	}
	.account {
		display: flex;
		align-items: center;
		gap: 9px;
		margin-top: auto;
		border-top: 1px solid #41433b;
		padding: 17px 7px 0;
	}
	.avatar {
		display: grid;
		place-items: center;
		width: 29px;
		height: 29px;
		border-radius: 50%;
		background: #ae9bfc;
		color: #20221f;
		font-weight: 600;
		font-size: 12px;
	}
	.account strong {
		display: block;
		font-size: 12px;
	}
	.account small {
		color: #9b9e93;
		font-size: 11px;
	}
	.account button {
		color: #fff;
		border: 0;
		background: none;
		margin-left: auto;
	}
	.dashboard-main {
		padding: 45px min(5vw, 75px);
		max-width: 1440px;
	}
	.dashboard-header,
	.section-title,
	.lead-toolbar {
		display: flex;
		justify-content: space-between;
		align-items: end;
	}
	.admin-kicker {
		color: #85877d;
		font:
			10px 'DM Mono',
			monospace;
		letter-spacing: 0.08em;
		margin: 0;
	}
	.dashboard-header h1 {
		letter-spacing: -0.065em;
		font-size: 43px;
		margin: 9px 0 0;
		font-weight: 500;
	}
	.dashboard-header h1 span {
		color: #8fbb13;
	}
	.view-site {
		border: 1px solid #d2d1ca;
		padding: 10px 14px;
		border-radius: 99px;
		font-size: 13px;
	}
	.metric-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 14px;
		margin: 46px 0 65px;
	}
	.metric-card {
		min-height: 175px;
		padding: 22px;
		border: 1px solid #dfded7;
		background: white;
		border-radius: 7px;
	}
	.metric-card > span {
		color: #777970;
		font-size: 13px;
	}
	.metric-card strong {
		font-size: 37px;
		font-weight: 500;
		letter-spacing: -0.06em;
		display: block;
		margin: 20px 0 5px;
	}
	.metric-card p {
		margin: 0;
		font-size: 12px;
		color: #7d7f76;
	}
	.metric-card .positive {
		color: #6f9b00;
	}
	.metric-card i {
		color: #7d7f76;
		font-style: normal;
	}
	.metric-card.feature {
		background: #d9ff44;
		border-color: #d9ff44;
		position: relative;
		overflow: hidden;
	}
	.mini-chart {
		display: flex;
		align-items: end;
		height: 37px;
		gap: 5px;
		position: absolute;
		right: 18px;
		bottom: 20px;
	}
	.mini-chart i {
		display: block;
		width: 8px;
		border-radius: 4px 4px 0 0;
		background: #9bc11f;
	}
	.mini-chart i:nth-child(1) {
		height: 9px;
	}
	.mini-chart i:nth-child(2) {
		height: 17px;
	}
	.mini-chart i:nth-child(3) {
		height: 14px;
	}
	.mini-chart i:nth-child(4) {
		height: 24px;
	}
	.mini-chart i:nth-child(5) {
		height: 20px;
	}
	.mini-chart i:nth-child(6) {
		height: 33px;
	}
	.mini-chart i:nth-child(7) {
		height: 29px;
	}
	.section-title h2 {
		font-size: 27px;
		letter-spacing: -0.055em;
		font-weight: 500;
		margin: 8px 0 0;
	}
	.add-button {
		border: 0;
		background: #20221f;
		color: #fff;
		border-radius: 99px;
		padding: 10px 14px;
		font-size: 12px;
		cursor: pointer;
	}
	.lead-toolbar {
		align-items: center;
		margin: 27px 0 16px;
	}
	.filter-group {
		display: flex;
		gap: 5px;
	}
	.filter-group button {
		border: 0;
		background: transparent;
		color: #777970;
		padding: 7px 10px;
		border-radius: 99px;
		font-size: 12px;
		cursor: pointer;
	}
	.filter-group button.chosen {
		color: #24251f;
		background: #d9ff44;
	}
	.search {
		display: flex;
		align-items: center;
		background: white;
		border: 1px solid #dfded7;
		border-radius: 6px;
		padding: 0 9px;
	}
	.search span {
		color: #777970;
		font-size: 17px;
	}
	.search input {
		background: none;
		border: 0;
		outline: 0;
		padding: 8px;
		width: 170px;
		font-size: 12px;
	}
	.lead-table-wrap {
		background: white;
		border: 1px solid #dfded7;
		border-radius: 7px;
		overflow-x: auto;
	}
	table {
		border-collapse: collapse;
		width: 100%;
		min-width: 720px;
	}
	th {
		color: #85877d;
		background: #fbfaf8;
		font-size: 10px;
		font-weight: 500;
		text-align: left;
		padding: 13px 16px;
	}
	td {
		font-size: 12px;
		border-top: 1px solid #eeede8;
		padding: 14px 16px;
		color: #5e6058;
	}
	td strong {
		display: block;
		color: #292a25;
		font-size: 13px;
	}
	td small {
		color: #92938c;
		display: block;
		margin-top: 3px;
	}
	.status {
		border-radius: 99px;
		padding: 5px 8px;
		font-size: 11px;
	}
	.new-线索 {
		background: #e9e8e3;
		color: #6c6d67;
	}
	.done-沟通 {
		background: #eee9ff;
		color: #7064b0;
	}
	.proposal-中 {
		background: #fff0c8;
		color: #9b6c00;
	}
	.done-成交 {
		background: #e1f4cc;
		color: #53850b;
	}
	.detail-button {
		border: 0;
		background: transparent;
		color: #5c8700;
		font-size: 12px;
		cursor: pointer;
	}
	.empty {
		text-align: center;
		padding: 34px;
	}
	.bottom-grid {
		display: grid;
		grid-template-columns: 1.35fr 0.85fr;
		gap: 14px;
		margin-top: 58px;
	}
	.activity-card,
	.next-card {
		border-radius: 7px;
		padding: 26px;
	}
	.activity-card {
		background: white;
		border: 1px solid #dfded7;
	}
	.activity-card h2,
	.next-card h2 {
		font-size: 24px;
		letter-spacing: -0.05em;
		font-weight: 500;
		margin: 8px 0 0;
	}
	.activity-card ul {
		list-style: none;
		margin: 25px 0 0;
		padding: 0;
	}
	.activity-card li {
		display: flex;
		gap: 10px;
		padding: 11px 0;
		border-top: 1px solid #efeee9;
	}
	.activity-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		margin-top: 5px;
	}
	.lime-dot {
		background: #a3cb20;
	}
	.violet-dot {
		background: #998cec;
	}
	.orange-dot {
		background: #f2a656;
	}
	.activity-card li p {
		margin: 0;
		font-size: 12px;
	}
	.activity-card li small {
		display: block;
		color: #92938c;
		margin-top: 4px;
	}
	.next-card {
		background: #bcb2ff;
	}
	.next-card h2 {
		font-family: 'Playfair Display';
		font-style: italic;
		font-size: 30px;
		line-height: 1.02;
		margin: 28px 0;
	}
	.next-card a {
		font-size: 12px;
		border-bottom: 1px solid;
		padding-bottom: 3px;
	}
	.modal-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(23, 24, 21, 0.4);
		z-index: 5;
		display: grid;
		place-items: center;
		padding: 20px;
	}
	.lead-modal {
		position: relative;
		width: min(100%, 410px);
		border-radius: 8px;
		background: #fff;
		padding: 31px;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.18);
	}
	.lead-modal h2 {
		font-size: 30px;
		letter-spacing: -0.06em;
		margin: 13px 0 4px;
	}
	.contact-name {
		color: #73746d;
		font-size: 13px;
		margin: 0;
	}
	.lead-modal dl {
		display: grid;
		gap: 13px;
		border-top: 1px solid #e5e4df;
		margin: 26px 0;
		padding-top: 18px;
	}
	.lead-modal dl div {
		display: flex;
		justify-content: space-between;
		font-size: 12px;
	}
	.lead-modal dt {
		color: #898a83;
	}
	.lead-modal dd {
		margin: 0;
		font-weight: 500;
	}
	.lead-modal label {
		display: block;
		font-size: 12px;
	}
	.lead-modal select {
		display: block;
		width: 100%;
		padding: 10px;
		margin-top: 7px;
		border: 1px solid #d8d7d1;
		border-radius: 4px;
		background: white;
	}
	.close {
		position: absolute;
		right: 15px;
		top: 12px;
		border: 0;
		background: none;
		font-size: 27px;
		cursor: pointer;
	}
	.modal-save {
		width: 100%;
		margin-top: 18px;
		background: #20221f;
		border: 0;
		border-radius: 99px;
		color: white;
		padding: 11px;
		cursor: pointer;
	}
	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
	}
	@media (max-width: 860px) {
		.admin-shell {
			grid-template-columns: 1fr;
		}
		.sidebar {
			min-height: auto;
			padding: 16px;
		}
		.sidebar nav {
			display: flex;
			overflow-x: auto;
			gap: 5px;
			margin: 20px 0 0;
		}
		.sidebar nav a {
			white-space: nowrap;
		}
		.account {
			display: none;
		}
		.dashboard-main {
			padding: 35px 16px;
		}
		.metric-grid,
		.bottom-grid {
			grid-template-columns: 1fr;
		}
		.lead-toolbar {
			align-items: start;
			gap: 12px;
			flex-direction: column;
		}
		.filter-group {
			max-width: 100%;
			overflow-x: auto;
		}
		.dashboard-header h1 {
			font-size: 35px;
		}
		.view-site {
			font-size: 0;
			padding: 15px;
		}
		.view-site::after {
			content: '↗';
			font-size: 14px;
		}
		.search {
			width: 100%;
		}
		.search input {
			width: 100%;
		}
	}
</style>
