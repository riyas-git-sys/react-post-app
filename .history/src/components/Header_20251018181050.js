import React, { useContext } from 'react'
import {FaLaptop, FaTablet, FaMobileAlt} from 'react-icons/fa'
import DataContext from '../context/DataContext'; // Remove the named import

const Header = ({ title }) => {
  const {width} = useContext(DataContext);

  return (
    <header className='Header'>
        <h1>{title}</h1>
        {
          width < 768 ? <FaMobileAlt />
            : width < 1020 ? <FaTablet />
            : <FaLaptop />
        }
    </header>
  )
}

export default Header