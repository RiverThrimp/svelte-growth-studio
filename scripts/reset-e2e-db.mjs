import { rmSync } from 'node:fs';

const testDatabase = new URL('../data/morrow.e2e.db', import.meta.url);

for (const suffix of ['', '-shm', '-wal']) {
	rmSync(new URL(`${testDatabase.pathname}${suffix}`, testDatabase), { force: true });
}
