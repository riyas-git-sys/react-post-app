import React from 'react'
import Feed from './Feed'

const Home = ({posts}) => {
  return (
    <main className='Home'>
        {posts.length >= 1 ? (
          <Feed posts={posts} />
        ) : (
          <p style={{marginTop: '2rem'}}>
            No Posts to display. Please create a new post.
          </p>
        )}
    </main>
  )
}

export default Home