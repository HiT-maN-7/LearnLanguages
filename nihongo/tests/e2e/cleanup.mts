// Removes test accounts that a crashed run left behind: `npm run test:e2e:cleanup`.
// Runs clean up after themselves, so normally there is nothing to do. Lists every e2e######## account first,
// then deletes only the ones a run on this machine recorded. For any other, name it:
// `npm run test:e2e:cleanup -- e2e12345678`. `-- --list` only lists.
import { connect, deleteAccounts, listTestAccounts, readLedger } from './accounts.mts'
import { lockHolder } from './lock.mts'

const args = process.argv.slice(2)
const named = args.filter(a => !a.startsWith('--'))
const holder = lockHolder()
if (holder) {
  console.error(`A test run is still going (process ${holder}). Let it finish: it removes its own accounts.`)
  process.exit(1)
}

const db = await connect()
try {
  const all = await listTestAccounts(db)
  const mine = new Set([...readLedger(), ...named])
  console.log(all.length ? 'Test accounts in the database:' : 'No test accounts in the database.')
  for (const a of all) console.log(`  ${a.username}  ${a.cards} cards, created ${a.createdAt.toISOString()}  ${mine.has(a.username) ? 'recorded or named' : 'NOT recorded by a run here: left alone'}`)
  if (!args.includes('--list')) {
    for (const d of await deleteAccounts(db, [...mine])) console.log(`deleted ${d.username} (${d.rows} rows)`)
  }
} finally {
  await db.end()
}
