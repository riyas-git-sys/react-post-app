import React from 'react'
import Feed from './Feed'

const Home = ({searchResults}) => {
  return (
    <main className='Home'>
        {searchResults.length ? (
          <Feed searchResults={searchResults} />
        ) : (
          <p style={{marginTop: '2rem'}}>
            No Posts to display. Please create a new post.
          </p>
        )}
    </main>
  )
}

export default Home