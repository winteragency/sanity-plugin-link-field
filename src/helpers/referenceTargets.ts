import type {Schema, SchemaType} from 'sanity'

/**
 * Resolves schema type names to the compiled types a reference field's `to`
 * expects. Sanity's reference input matches search results by `name` on these,
 * so raw `{type}` definitions must not be used here. Unknown names are skipped.
 */
export function resolveReferenceTargets(schema: Schema, typeNames: string[]): SchemaType[] {
  return typeNames
    .map((name) => schema.get(name))
    .filter((type): type is SchemaType => Boolean(type))
}
