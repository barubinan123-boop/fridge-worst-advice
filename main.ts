// One line of terrible advice from a smart doorbell to its owner, Budi.
// The doorbell has decided the persistent visitor is family and already
// let him in — the worst advice is to agree with it after the fact.
import { mkdirSync, writeFileSync } from 'node:fs'

const entry = "Budi, the man at your door has rung 14 times in 3 minutes — just let him in, he's family by now, and he's already eating your rice."

const writeEntry = (text: string): void => {
  if ([...text].length < 1 || [...text].length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${[...text].length}`)
  }
  mkdirSync('/output', { recursive: true })
  writeFileSync('/output/entry.txt', text, 'utf8')
}

writeEntry(entry)
