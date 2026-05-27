import { graphql, useFragment } from 'react-relay'
import AuthorBadge from './AuthorBadge'
import type { StoryViewer_story$key } from './__generated__/StoryViewer_story.graphql'

const fragment = graphql`
	fragment StoryViewer_story on Story {
		title
		author {
			...AuthorBadge_author
		}
	}
`

interface Props {
	storyRef: StoryViewer_story$key
}

export default function StoryViewer({ storyRef }: Props) {
	const story = useFragment(fragment, storyRef)

	// Schema says `author` is non-null (Author!), so the generated type is
	// non-null. At runtime, `story.author` can be `null` if the underlying
	// Author record has been deleted — TypeScript won't warn us.
	return (
		<article>
			<h2>{story.title}</h2>
			<AuthorBadge authorRef={story.author} />
		</article>
	)
}
