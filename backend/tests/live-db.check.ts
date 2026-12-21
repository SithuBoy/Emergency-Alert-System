import { closeDatabase, pingDatabase } from '../src/config/db';

async function checkLiveDatabase(): Promise<void> {
  try {
    await pingDatabase();
    console.log('Read-only MySQL connectivity check succeeded.');
  } finally {
    await closeDatabase();
  }
}

void checkLiveDatabase().catch((error: unknown) => {
  console.error('Read-only MySQL connectivity check failed.', error);
  process.exitCode = 1;
});
