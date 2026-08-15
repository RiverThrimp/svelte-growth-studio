# Morrow Studio — Independent Demo

## Problem

Demonstrate a credible visitor-to-lead workflow for a small studio without relying on a hosted backend or real customer data.

## Role

Senior Full-Stack Engineer responsible for the SvelteKit application, server actions, local SQLite persistence, signed-session protection, responsive UI, tests, and documentation.

## Implementation

The public site submits an inquiry through a SvelteKit server action. A server-side module persists local illustrative data in SQLite. The admin route is protected by a signed HTTP-only cookie verified in the SvelteKit request hook. The production path refuses administrator login when required configuration is absent.

## Validation

The repository includes type checking, linting, Playwright E2E coverage, and a production build command. It is intentionally not deployed until hosting and a public domain are approved.

## Boundaries

This is an Independent Demo. Brand names, people, pipeline amounts, and case-study metrics are illustrative; no client data, credentials, payment information, or production authentication system is included.
