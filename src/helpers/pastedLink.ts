import {type FormPatch, set, unset} from 'sanity'

import type {LinkValueFieldName} from './linkInputMembers'

type PastedLinkTarget = {
  type: string
  field: LinkValueFieldName
  value: string
}

const SCHEME_LINK_TYPES: {scheme: string; type: string; field: LinkValueFieldName}[] = [
  {scheme: 'mailto:', type: 'email', field: 'email'},
  {scheme: 'tel:', type: 'phone', field: 'phone'},
  {scheme: 'sms:', type: 'sms', field: 'sms'},
  {scheme: 'fax:', type: 'fax', field: 'fax'},
]

const safeDecode = (value: string): string => {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

// Pasting HTML into Portable Text creates links shaped like Sanity's built-in
// link (`{_type, href}`), with no `type` and none of this plugin's value fields.
export function getPastedHref(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined

  const {type, href} = value as {type?: unknown; href?: unknown}
  if (type || typeof href !== 'string') return undefined

  return href.trim() || undefined
}

// Unmatched schemes become an external URL so the editor at least sees what was
// pasted; a type the field does not offer is never chosen.
export function resolvePastedLink(
  href: string,
  availableTypes: string[],
): PastedLinkTarget | undefined {
  const lowerHref = href.toLowerCase()

  for (const {scheme, type, field} of SCHEME_LINK_TYPES) {
    if (!lowerHref.startsWith(scheme) || !availableTypes.includes(type)) continue

    // mailto: may carry ?subject=... and tel: may be percent-encoded.
    const value = safeDecode(href.slice(scheme.length).split('?')[0] ?? '').trim()
    if (value) return {type, field, value}
  }

  return availableTypes.includes('external')
    ? {type: 'external', field: 'url', value: href}
    : undefined
}

/** Patches relative to the link object, so they must go through its `onChange`. */
export function createPastedLinkPatches(
  href: string,
  availableTypes: string[],
): FormPatch[] | undefined {
  const target = resolvePastedLink(href, availableTypes)
  if (!target) return undefined

  return [set(target.type, ['type']), set(target.value, [target.field]), unset(['href'])]
}
