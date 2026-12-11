import {describe, expect, it} from 'vitest'

import {linkField} from '../linkField'
import {createTestWorkspace} from '../test/formHarness'
import {article, page} from '../test/schemaFixtures'

import {resolveReferenceTargets} from './referenceTargets'

describe('resolveReferenceTargets', () => {
  it('returns compiled schema types with names', async () => {
    const workspace = await createTestWorkspace({
      name: 'test',
      plugins: [linkField()],
      schema: {types: [page, article]},
    })

    const targets = resolveReferenceTargets(workspace.schema, ['page', 'article'])

    expect(targets.map((type) => type.name)).toEqual(['page', 'article'])
  })

  it('skips names that are not in the schema', async () => {
    const workspace = await createTestWorkspace({
      name: 'test',
      plugins: [linkField()],
      schema: {types: [page]},
    })

    const targets = resolveReferenceTargets(workspace.schema, ['page', 'missing'])

    expect(targets.map((type) => type.name)).toEqual(['page'])
  })
})
