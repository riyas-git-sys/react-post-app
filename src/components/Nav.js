import React, { useContext } from 'react'
import {Link} from 'react-router-dom';
import { DataContext } from '../context/DataContext';

const Nav = () => {
  const { search, setSearch } = useContext(DataContext);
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
          <Link to='/post' style={{color: 'white', textDecoration: 'none'}}><li>Post</li></Link>
          <Link to='/about' style={{color: 'white', textDecoration: 'none'}}><li>About</li></Link>
        </ul>
    </nav>
  )
}

export default Nav