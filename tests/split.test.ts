import { test } from 'node:test'
import assert from 'node:assert/strict'
import { splitDump, makeSmaller } from '../src/lib/split.ts'

test('splits lines, bullets and lead-ins', () => {
  const steps = splitDump('- call the vet\n2. I need to pay the electric bill\n* remember to buy dog food')
  assert.deepEqual(steps.map((s) => s.title), ['Call the vet', 'Pay the electric bill', 'Buy dog food'])
})

test('splits "and" only when a new action follows', () => {
  const steps = splitDump('call the vet and buy dog food\nbuy mac and cheese')
  assert.deepEqual(steps.map((s) => s.title), ['Call the vet', 'Buy dog food', 'Buy mac and cheese'])
})

test('drops duplicates and empty lines', () => {
  const steps = splitDump('Call mom\n\ncall mom\n')
  assert.equal(steps.length, 1)
})

test('estimates minutes', () => {
  const [a] = splitDump('call the vet')
  assert.equal(a.minutes, 5)
})

test('make smaller gives a tiny first move', () => {
  const parts = makeSmaller('Call the vet')
  assert.equal(parts.length, 2)
  assert.match(parts[0], /^Find the phone number/)
  assert.equal(parts[1], 'Call the vet')
})
