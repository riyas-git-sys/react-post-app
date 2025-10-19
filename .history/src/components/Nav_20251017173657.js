import React from 'react'
import {Link} from 'react-router-dom';

const Nav = (props) => {
  const search = props.search;
  const setSearch = props.setSearch;
  return (
    <nav className='Nav'>
        <form className='searchForm' onSubmit={(e) => e.preventDefault()}>
          <label htmlFor='search'>Search Posts</label>
          <input 
            id='search'
            type='text'
            placeholder='Search...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </form>
        <ul>
          <Link to='/' style={{color: 'white', textDecoration: 'none'}}><li>Home</li></Link>
          <Link to='/post'><li>Post</li></Link>
          <Link to='/about'><li>About</li></Link>
        </ul>
    </nav>
  )
}

export default Nav