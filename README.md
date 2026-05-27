# Repro: Relay generated types lie about nullability when a record is deleted

## Summary

Relay's generated TypeScript types treat non-null schema fields as non-null at runtime.
They aren't: if the underlying store record is deleted (via `store.delete`, mutation
updaters, etc.), a non-null linked field reads as `null` and `useFragment` can return
`null`/`undefined` — with no compile-time warning.

## Run

```sh
pnpm install
pnpm dev
```

Open the dev server URL, then click **Delete Author record from store**. You get:

```
TypeError: Cannot read properties of null (reading 'name')
```

## What happens

- Schema: `Story.author: Author!` (non-null).
- `store.delete('author-1')` removes the Author record.
- `StoryViewer`'s `useFragment` re-reads. `story.author` is `null` at runtime, but its
  generated type is non-null.
- That `null` is forwarded as `authorRef` to `<AuthorBadge>`, whose `useFragment` returns
  `null`. `author.name` throws.

No React state, no captured stale ref — the lie is on the field type itself.

## Suggested fix

The generated TS type for a non-null linked field should be `T | null`, since the runtime
can produce `null` whenever the referenced record is missing from the store.

## Files

- `schema.graphql` — `Story.author: Author!`.
- `src/App.tsx` — runs the query, deletes `author-1`.
- `src/StoryViewer.tsx` — reads `story.author` and forwards it.
- `src/AuthorBadge.tsx` — `useFragment` on the (now-null) ref, crashes on `.name`.
