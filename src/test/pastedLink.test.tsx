import {screen, waitFor} from '@testing-library/react'
import {defineField, defineType, type FormPatch, type PatchEvent} from 'sanity'
import {describe, expect, it} from 'vitest'

import {linkField} from '../linkField'

import {renderDocumentForm} from './formHarness'
import {demoWithLinkOptions, page} from './schemaFixtures'

const readOnlyDemo = defineType({
  name: 'demo',
  title: 'Demo',
  type: 'document',
  fields: [defineField({name: 'link', title: 'Link', type: 'link', readOnly: true})],
})

async function renderLink(link: Record<string, unknown>, {readOnly = false} = {}) {
  const patches: FormPatch[] = []

  await renderDocumentForm({
    config: {
      name: 'test',
      plugins: [linkField()],
      schema: {types: [page, readOnly ? readOnlyDemo : demoWithLinkOptions()]},
    },
    documentType: 'demo',
    documentValue: {link},
    // The form builder prefixes every change with a setIfMissing for the parent object.
    onChange: (event: PatchEvent) =>
      patches.push(...event.patches.filter((patch) => patch.type !== 'setIfMissing')),
  })

  await screen.findByRole('button', {name: /Select link type/}, {timeout: 10000})

  return patches
}

// Pasting `<a href="...">` into Portable Text stores the annotation in the shape
// of Sanity's built-in link, which is what these values mimic.
describe('links pasted into Portable Text', () => {
  it('moves a pasted web address into an external link', async () => {
    const patches = await renderLink({_type: 'link', _key: 'a1', href: 'https://example.com/docs'})

    await waitFor(() => expect(patches).toHaveLength(3))
    expect(patches).toEqual([
      expect.objectContaining({type: 'set', path: ['link', 'type'], value: 'external'}),
      expect.objectContaining({
        type: 'set',
        path: ['link', 'url'],
        value: 'https://example.com/docs',
      }),
      expect.objectContaining({type: 'unset', path: ['link', 'href']}),
    ])
  })

  it('moves a pasted mailto: link into an e-mail link', async () => {
    const patches = await renderLink({_type: 'link', _key: 'a1', href: 'mailto:hello@example.com'})

    await waitFor(() => expect(patches).toHaveLength(3))
    expect(patches[0]).toMatchObject({path: ['link', 'type'], value: 'email'})
    expect(patches[1]).toMatchObject({path: ['link', 'email'], value: 'hello@example.com'})
  })

  it('does not patch a read-only field', async () => {
    const patches = await renderLink(
      {_type: 'link', _key: 'a1', href: 'https://example.com/docs'},
      {readOnly: true},
    )

    await new Promise((resolve) => setTimeout(resolve, 200))
    expect(patches).toEqual([])
  })

  it('leaves links created in the Studio alone', async () => {
    const patches = await renderLink({_type: 'link', type: 'external', url: 'https://example.com'})

    // Give any effect a chance to run before asserting nothing was patched.
    await new Promise((resolve) => setTimeout(resolve, 200))
    expect(patches).toEqual([])
  })
})
