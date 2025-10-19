import React, { useState, useEffect } from'react';
import './App.css';
import Header from './components/Header';
import Nav from './components/Nav';
import Home from './components/Home';
import NewPost from './components/NewPost';
import EditPost from './components/EditPost';
import PostPage from './components/PostPage';
import About from './components/About';
import Missing from './components/Missing';
import Footer from './components/Footer';
import { Route, Routes, useNavigate } from 'react-router-dom';
import {format} from 'date-fns'
import api from './api/posts';
import useWindowSize from './hooks/useWindowSize';
import useAxiosFetch from './hooks/useAxiosFetch';
import DataProvider from './context/DataContext';


const App = () => {
  return (
    <div className="App">
      <DataProvider>
        <Header 
          title={'Social Media'}
        />
        <Nav />
        <Routes>
          <Route path='/' element={
            <Home 
              posts={searchResults} 
              fetchError={fetchError} 
              isLoading={isLoading}
            />} 
          />
          <Route path='/about' element={<About />}/>
          <Route path='/post'>
            <Route index element={
              <NewPost 
                handleSubmit={handleSubmit}
                postTitle={postTitle}
                setPostTitle={setPostTitle}
                postBody={postBody}
                setPostBody={setPostBody}
              />
            } />
            <Route path=':id' element={<PostPage posts={posts} handleDelete={(id) => handleDelete(id)} />} />
          </Route>
          <Route path='/edit/:id' element={
            <EditPost 
              posts={posts} 
              handleEdit={handleEdit} 
              editBody={editBody} 
              setEditBody={setEditBody} 
              editTitle={editTitle} 
              setEditTitle={setEditTitle} 
            />} 
          />
          <Route path='*' element={<Missing />} />
        </Routes>
        <Footer />
      </DataProvider>
    </div>
  );
}

export default App;
