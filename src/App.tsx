import { graphql, useLazyLoadQuery } from 'react-relay'
import { commitLocalUpdate } from 'relay-runtime'
import StoryViewer from './StoryViewer'
import { environment } from './environment'
import type { AppQuery as AppQueryType } from './__generated__/AppQuery.graphql'

const AppQuery = graphql`
	query AppQuery {
		story(id: "story-1") {
			...StoryViewer_story
		}
	}
`

export default function App() {
	const data = useLazyLoadQuery<AppQueryType>(AppQuery, {})

	const handleDelete = () => {
		commitLocalUpdate(environment, (store: any) => {
			store.delete('author-1')
		})
	}

	return (
		<div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 720, margin: '2rem auto', padding: '0 1rem' }}>
			<h1>react-relay: useFragment returns undefined when a nested non-null record is deleted</h1>
			<p>
				The schema says <code>Story.author</code> is non-null (<code>Author!</code>), so Relay's generated
				TypeScript types say <code>story.author</code> is a non-null fragment ref. But the runtime can return{' '}
				<code>null</code> if the underlying <code>Author</code> record has been deleted from the store — no
				state pattern required to reproduce.
			</p>
			<ol>
				<li>Page renders the story + author below.</li>
				<li>
					Click <strong>Delete Author record from store</strong>. This calls{' '}
					<code>commitLocalUpdate(env, store ={'>'} store.delete('author-1'))</code>.
				</li>
				<li>
					<code>StoryViewer</code> re-reads via <code>useFragment</code>. <code>story.author</code> is now{' '}
					<code>null</code> at runtime despite the non-null type.
				</li>
				<li>
					The <code>null</code> is forwarded to <code>AuthorBadge</code> as a fragment ref. Its{' '}
					<code>useFragment</code> returns <code>undefined</code>, and <code>author.name</code> throws:{' '}
					<code>Cannot read properties of undefined (reading 'name')</code>.
				</li>
			</ol>
			<button onClick={handleDelete} type="button" style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>
				Delete Author record from store
			</button>
			<hr style={{ margin: '1.5rem 0' }} />
			{data.story ? <StoryViewer storyRef={data.story} /> : <p>No story</p>}
		</div>
	)
}
