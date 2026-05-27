import { Environment, Network, RecordSource, Store, type FetchFunction } from 'relay-runtime'

// Mock fetcher: returns a single Story with a nested Author.
const fetchFn: FetchFunction = async () => ({
	data: {
		story: {
			__typename: 'Story',
			id: 'story-1',
			title: 'Hello world',
			author: {
				__typename: 'Author',
				id: 'author-1',
				name: 'Jane Doe',
			},
		},
	},
})

export const environment = new Environment({
	network: Network.create(fetchFn),
	store: new Store(new RecordSource()),
})
