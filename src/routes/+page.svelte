<script lang="ts">
	import { resolve } from '$app/paths';
	import { enhance } from '$app/forms';
	import BrandMark from '$lib/components/BrandMark.svelte';
	import { caseStudies, services } from '$lib/data/studio';

	let { form } = $props();
	let submitted = $state(false);
	let menuOpen = $state(false);
</script>

<svelte:head>
	<title>Morrow. — AI 内容与增长工作室</title>
	<meta
		name="description"
		content="Morrow 帮助成长型团队，用清晰的叙事、内容系统和 AI 工作流创造持续增长。"
	/>
</svelte:head>

<div class="site-shell">
	<header class="nav-wrap">
		<nav class="nav container" aria-label="主导航">
			<BrandMark />
			<button
				class="menu-button"
				aria-expanded={menuOpen}
				aria-label="切换导航菜单"
				onclick={() => (menuOpen = !menuOpen)}>菜单</button
			>
			<div class:nav-open={menuOpen} class="nav-links">
				<a href="#services" onclick={() => (menuOpen = false)}>服务</a>
				<a href="#work" onclick={() => (menuOpen = false)}>案例</a>
				<a href="#about" onclick={() => (menuOpen = false)}>关于</a>
				<a class="nav-cta" href="#contact" onclick={() => (menuOpen = false)}
					>开始合作 <span>↗</span></a
				>
			</div>
		</nav>
	</header>

	<main>
		<section class="hero container">
			<p class="eyebrow">独立增长工作室 · 上海 / Remote</p>
			<h1>让好产品，<br /><em>被真正看见。</em></h1>
			<div class="hero-bottom">
				<p>
					我们与有野心的小团队合作，用更清晰的表达、更聪明的系统，把下一步增长变成可执行的日常。
				</p>
				<a class="round-link" href="#work" aria-label="查看精选案例">↓</a>
			</div>
			<div class="hero-orb" aria-hidden="true"><span></span></div>
		</section>

		<section class="statement-band">
			<div class="statement-grid container">
				<p class="eyebrow">我们相信</p>
				<h2>增长不该靠更大的音量，<br />而是靠<span>更准确的共鸣。</span></h2>
			</div>
		</section>

		<section id="services" class="section container">
			<div class="section-heading">
				<p class="eyebrow">服务方式</p>
				<p>从品牌的第一句话，到每一次可衡量的行动。</p>
			</div>
			<div class="service-grid">
				{#each services as service (service.number)}
					<article class="service-card">
						<span>{service.number}</span>
						<h3>{service.title}</h3>
						<p>{service.copy}</p>
						<a href="#contact" aria-label={`咨询${service.title}`}>探索服务 <b>↗</b></a>
					</article>
				{/each}
			</div>
		</section>

		<section id="work" class="section work-section">
			<div class="container">
				<div class="section-heading">
					<p class="eyebrow">精选合作</p>
					<p>战略、设计与系统，在真实业务里一起发生。</p>
				</div>
				<div class="case-list">
					{#each caseStudies as study, index (study.tag)}
						<article class="case-card {study.accent}">
							<div class="case-index">0{index + 1}</div>
							<div class="case-content">
								<p class="case-tag">{study.tag}</p>
								<h3>{study.title}</h3>
								<p>{study.description}</p>
								<a href="#contact">查看项目 <span>↗</span></a>
							</div>
							<div class="case-metric">
								<strong>{study.metric}</strong><span>{study.metricLabel}</span>
							</div>
						</article>
					{/each}
				</div>
			</div>
		</section>

		<section id="about" class="about-section container">
			<div>
				<p class="eyebrow">关于 Morrow</p>
				<h2>少一点噪音，<br />多一点前进。</h2>
			</div>
			<div class="about-copy">
				<p>
					我是 Feng，一名专注于产品叙事与数字体验的独立创作者。Morrow
					是我与产品团队共同工作的方式：保持好奇、保持诚实，并持续把复杂的事做得简单。
				</p>
				<a href="mailto:hello@morrow.studio">hello@morrow.studio <span>↗</span></a>
			</div>
		</section>

		<section id="contact" class="contact-section">
			<div class="contact-grid container">
				<div>
					<p class="eyebrow">开始一段对话</p>
					<h2>你的下一步，<br /><em>从这里开始。</em></h2>
				</div>
				{#if submitted || form?.inquirySuccess}
					<div class="success-card" role="status">
						<span>✓</span>
						<h3>已收到你的想法。</h3>
						<p>我们会在 2 个工作日内回复。现在可以继续浏览案例，或直接写信给我们。</p>
						<button onclick={() => (submitted = false)}>再提交一条</button>
					</div>
				{:else}
					<form
						class="contact-form"
						method="POST"
						use:enhance={() => {
							return async ({ result, update }) => {
								await update();
								if (result.type === 'success') submitted = true;
							};
						}}
					>
						<label>怎么称呼你？<input required name="name" placeholder="你的名字" /></label>
						<label
							>工作邮箱<input
								required
								type="email"
								name="email"
								placeholder="you@company.com"
							/></label
						>
						<label
							>想一起解决什么？<textarea
								required
								name="message"
								rows="3"
								placeholder="简单说说你的产品和当前的挑战"></textarea></label
						>
						<button class="submit-button" type="submit">发送想法 <span>↗</span></button>
						{#if form?.inquiryError}<p class="form-error" role="alert">{form.inquiryError}</p>{/if}
					</form>
				{/if}
			</div>
		</section>
	</main>

	<footer class="footer container">
		<BrandMark />
		<p>© {new Date().getFullYear()} Morrow Studio</p>
		<a href={resolve('/admin')}>Studio Console ↗</a>
	</footer>
</div>
