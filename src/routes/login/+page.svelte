<script lang="ts">
	import { resolve } from '$app/paths';
	let { form } = $props();
</script>

<svelte:head
	><title>Sign in — Morrow Studio</title><meta name="robots" content="noindex" /></svelte:head
>
<main class="login-page">
	<a href={resolve('/')}>← Morrow.</a>
	<section>
		<p>STUDIO CONSOLE</p>
		<h1>Welcome back.</h1>
		<form method="POST">
			<label
				>Email<input required type="email" name="email" placeholder="admin@morrow.studio" /></label
			><label>Password<input required type="password" name="password" /></label
			>{#if form?.loginError}<div role="alert">{form.loginError}</div>{/if}<button>Sign in →</button
			>
		</form>
		<small>Local demo credentials are configured in `.env`.</small>
	</section>
</main>

<style>
	.login-page {
		min-height: 100vh;
		padding: 30px;
		background: #20221f;
		color: #fff;
	}
	.login-page > a {
		font-weight: 600;
	}
	.login-page section {
		width: min(100%, 410px);
		margin: 15vh auto;
	}
	.login-page p {
		font:
			11px 'DM Mono',
			monospace;
		letter-spacing: 0.08em;
		color: #a4ca2b;
	}
	.login-page h1 {
		font-size: 55px;
		letter-spacing: -0.07em;
		margin: 15px 0 35px;
	}
	.login-page form {
		display: grid;
		gap: 18px;
	}
	.login-page label {
		font-size: 13px;
		color: #d2d4cb;
	}
	.login-page input {
		width: 100%;
		display: block;
		margin-top: 7px;
		padding: 12px;
		border: 1px solid #5a5c52;
		background: transparent;
		color: #fff;
		border-radius: 4px;
	}
	.login-page button {
		border: 0;
		border-radius: 99px;
		padding: 13px;
		background: #d9ff44;
		color: #20221f;
		font-weight: 600;
		cursor: pointer;
	}
	.login-page [role='alert'] {
		color: #ffc1ae;
		font-size: 13px;
	}
	.login-page small {
		display: block;
		color: #999c90;
		margin-top: 24px;
	}
</style>
