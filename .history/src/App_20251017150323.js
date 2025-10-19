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
      <Header title={'Social Media'}/>
      <Nav />
      <Home />
      <NewPost />
      <PostPage />
      <About />
      <Missing />
      <Footer />
    </div>
  );
}

export default App;
