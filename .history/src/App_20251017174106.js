import React, { useState, useEffect } from'react';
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
import {format} from 'date-fns'

const App = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: 'My First Post 1',
      datetime: 'June 01, 2022 - 10:30:00 AM',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque auctor, tortor sed condimentum sagittis, velit velit mollis nunc, ut bibendum velit nunc at lectus. Aliquam erat volutpat. Nullam nec turpis condimentum, ullamcorper velit et, aliquet lectus.',
    },
    {
      id: 2,
      title: 'My Second Post 2',
      datetime: 'June 02, 2022 - 11:30:00 AM',
      body: 'In hac habitasse platea dictumst. Quisque vel facilisis arcu. Sed vel turpis auctor, faucibus nunc et, semper turpis. Donec euismod, nulla vel fermentum tempus, mauris arcu consectetur neque, id faucibus mauris arcu in ex.',
    },
    {
      id: 3,
      title: 'My Third Post 3',
      datetime: 'June 03, 2022 - 12:30:00 PM',
      body: 'Nullam auctor, tortor sed condimentum sagittis, velit velit mollis nunc, ut bibendum velit nunc at lectus. Aliquam erat volutpat. Nullam nec turpis condimentum, ullamcorper velit et, aliquet lectus.',
    },
    {
      id: 4,
      title: 'My Fourth Post 4',
      datetime: 'June 04, 2022 - 1:30:00 PM',
      body: 'In hac habitasse platea dictumst. Quisque vel facilisis arcu. Sed vel turpis auctor, faucibus nunc et, semper turpis. Donec euismod, nulla vel fermentum tempus, mauris arcu consectetur neque, id faucibus mauris arcu in ex.',
    }
  ]);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');

  useEffect(() => {
    const filteredResults = posts.filter((post) => 
      post.body.toLowerCase().includes(search.toLowerCase()) || 
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.datetime.toLowerCase().includes(search.toLowerCase())
    );
    setSearchResults(filteredResults.reverse());
  }, [posts, search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ids=posts.map((post) => post.id);
    const id = Math.max(...ids) + 1;
    const datetime = format(new Date(), 'MMMM dd, yyyy - h:mm:ss a');
    const newPost = {
      id, 
      title: postTitle,
      datetime,
      body: postBody
    }
    const allPosts = [...posts, newPost];
    setPosts(allPosts);
    setPostTitle('');
    setPostBody('');
  }

  const handleDelete = () => {
    
  }

  return (
    <div className="App">
      <Header 
        title={'Social Media'}
      />
      <Nav 
        search={search} 
        setSearch={setSearch}
      />
      <Routes>
        <Route path='/' element={<Home 
          searchResults={searchResults}/>} 
        />
        <Route path='postpage' element={<PostPage posts={posts} />} />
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
          <Route path=':id' element={<PostPage posts={posts} handleDelete={handleDelete} />} />
        </Route>
        <Route path='*' element={<Missing />} />
      </Routes>
      
      
      <PostPage />
      {/* <Post /> */}
      <Footer />
    </div>
  );
}

export default App;
