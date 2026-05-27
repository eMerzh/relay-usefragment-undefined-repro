import { graphql, useFragment } from 'react-relay'
import type { AuthorBadge_author$key } from './__generated__/AuthorBadge_author.graphql'

const fragment = graphql`
	fragment AuthorBadge_author on Author {
		name
	}
`

interface Props {
	authorRef: AuthorBadge_author$key
}

export default function AuthorBadge({ authorRef }: Props) {
	const author = useFragment(fragment, authorRef)

	// TypeScript thinks `author` is { readonly name: string; ... }.
	// At runtime, `author` can be `undefined` if the underlying Author record
	// has been deleted from the store. Reading `.name` throws.
	console.log('[AuthorBadge] author is:', author)

	return <span>by {author.name}</span>
}
