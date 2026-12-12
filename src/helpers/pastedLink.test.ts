import {describe, expect, it} from 'vitest'

import {createPastedLinkPatches, getPastedHref, resolvePastedLink} from './pastedLink'

const defaultTypes = ['internal', 'external', 'email', 'phone']

describe('getPastedHref', () => {
  it('returns the href of a link that has no type', () => {
    expect(getPastedHref({_type: 'link', href: ' https://example.com '})).toBe(
      'https://example.com',
    )
  })

  it('ignores links that already have a type', () => {
    expect(
      getPastedHref({_type: 'link', type: 'external', href: 'https://example.com'}),
    ).toBeUndefined()
    expect(
      getPastedHref({_type: 'link', type: 'external', url: 'https://example.com'}),
    ).toBeUndefined()
  })

  it('ignores missing, empty and non-string hrefs', () => {
    expect(getPastedHref(undefined)).toBeUndefined()
    expect(getPastedHref({_type: 'link'})).toBeUndefined()
    expect(getPastedHref({_type: 'link', href: '   '})).toBeUndefined()
    expect(getPastedHref({_type: 'link', href: 42})).toBeUndefined()
  })
})

describe('resolvePastedLink', () => {
  it('turns web addresses and relative paths into external links', () => {
    expect(resolvePastedLink('https://example.com/docs?a=1#top', defaultTypes)).toEqual({
      type: 'external',
      field: 'url',
      value: 'https://example.com/docs?a=1#top',
    })
    expect(resolvePastedLink('/about', defaultTypes)).toEqual({
      type: 'external',
      field: 'url',
      value: '/about',
    })
  })

  it('turns mailto: links into e-mail links, dropping the query', () => {
    expect(resolvePastedLink('mailto:hello@example.com?subject=Hi', defaultTypes)).toEqual({
      type: 'email',
      field: 'email',
      value: 'hello@example.com',
    })
    expect(resolvePastedLink('MAILTO:hello@example.com', defaultTypes)?.type).toBe('email')
  })

  it('turns tel: links into phone links, decoding the number', () => {
    expect(resolvePastedLink('tel:+46%2070%20123%2045%2067', defaultTypes)).toEqual({
      type: 'phone',
      field: 'phone',
      value: '+46 70 123 45 67',
    })
  })

  it('uses sms: and fax: only when those types are enabled', () => {
    expect(resolvePastedLink('sms:+4670123', [...defaultTypes, 'sms'])).toEqual({
      type: 'sms',
      field: 'sms',
      value: '+4670123',
    })
    expect(resolvePastedLink('fax:+4670123', [...defaultTypes, 'fax'])?.type).toBe('fax')
    expect(resolvePastedLink('sms:+4670123', defaultTypes)).toEqual({
      type: 'external',
      field: 'url',
      value: 'sms:+4670123',
    })
  })

  it('falls back to an external link when mailto: has no address', () => {
    expect(resolvePastedLink('mailto:', defaultTypes)?.type).toBe('external')
    expect(resolvePastedLink('mailto:?subject=Hi', defaultTypes)?.type).toBe('external')
  })

  it('keeps malformed percent-encoding as typed', () => {
    expect(resolvePastedLink('tel:+46%E070', defaultTypes)?.value).toBe('+46%E070')
  })

  it('returns nothing when the field cannot hold the link', () => {
    expect(resolvePastedLink('https://example.com', ['internal', 'email'])).toBeUndefined()
    expect(resolvePastedLink('mailto:hello@example.com', ['email'])?.type).toBe('email')
  })
})

describe('createPastedLinkPatches', () => {
  it('sets the type and value field, and removes the pasted href', () => {
    const patches = createPastedLinkPatches('https://example.com', defaultTypes)

    expect(patches).toEqual([
      expect.objectContaining({type: 'set', path: ['type'], value: 'external'}),
      expect.objectContaining({type: 'set', path: ['url'], value: 'https://example.com'}),
      expect.objectContaining({type: 'unset', path: ['href']}),
    ])
  })

  it('returns undefined when no available type fits', () => {
    expect(createPastedLinkPatches('https://example.com', ['internal'])).toBeUndefined()
  })
})
