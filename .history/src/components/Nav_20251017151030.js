import React, {useState} from 'react'
import {Link} from 'react-router-dom';

const Nav = (props) => {
  const search = props.search;
  const setSearch = props.setSearch;
  return (
    <nav className='nav'>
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
          <li Link to='/'>Home</li>
          <li><Link to='/post'>Post</Link></li>
          <li><Link to='/about'>About</Link></li>
        </ul>
    </nav>
  )
}

export default Nav