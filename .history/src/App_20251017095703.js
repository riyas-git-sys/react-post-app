import React, { useState } from'react';
import './App.css';
import Header from './components/Header';
import Nav from './components/Nav';
import Home from './components/Home';
import NewPost from './components/NewPost';
import PostPage from './components/PostPage';
import Post from './components/Post';
import About from './components/About';
import Missing from './components/Missing';
import Footer from './components/Footer';
import { Route, Routes, Link } from 'react-router-dom';
import PostLayout from './components/PostLayout';

const App = () => {
  return (
    <div className="App">
      <nav>
        <ul>
          <li><Link to='/' >Home</Link></li>
          <li><Link to='/about' >About</Link></li>
          <li><Link to='/postpage' >Postpage</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/postpage' element={<PostLayout />}>
          <Route index element={<PostPage />} />
          <Route path=':id' element={<Post />} />
          <Route path='newpost' element={<NewPost />} />
        </Route>
        <Route path='*' element={<Missing />} />
      </Routes>
      {/* <Header />
      <Nav />
      <Home />
      <NewPost />
      <PostPage />
      <About />
      <Missing />
      <Footer /> */}
    </div>
  );
}

export default App;
