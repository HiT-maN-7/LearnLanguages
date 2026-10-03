// One-time setup after cloning: `npm run setup`
// 1) creates the project's Python venv, 2) installs edge-tts into it, 3) records all voice clips.
// Plain JS on purpose so it runs before anything else is installed.
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const win = process.platform === 'win32'
const venvPython = win ? '.venv/Scripts/python.exe' : '.venv/bin/python'

const run = (cmd, args) => {
  console.log(`\n> ${cmd} ${args.join(' ')}`)
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: false })
  if (r.status !== 0) process.exit(r.status ?? 1)
}

// Find a system Python 3 to create the venv with.
const candidates = win ? [['py', ['-3']], ['python', []], ['python3', []]] : [['python3', []], ['python', []]]
const python = candidates.find(([cmd, pre]) => spawnSync(cmd, [...pre, '--version'], { stdio: 'ignore' }).status === 0)
if (!python) {
  console.error('Python 3 not found. Install it from https://www.python.org/downloads/ and run `npm run setup` again.')
  process.exit(1)
}

if (!existsSync(venvPython)) run(python[0], [...python[1], '-m', 'venv', '.venv'])
run(venvPython, ['-m', 'pip', 'install', '--quiet', '--disable-pip-version-check', '-r', 'scripts/requirements.txt'])
run(process.execPath, ['node_modules/tsx/dist/cli.mjs', 'scripts/audio.ts'])
console.log('\nSetup done. Start the app with `npm run dev`.')
