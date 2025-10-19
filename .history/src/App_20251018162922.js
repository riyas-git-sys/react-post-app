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


const App = () => {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const navigate = useNavigate();
  const {width} = useWindowSize();

  useEffect(() => {
    const fetchPosts = async() => {
      try{
        const response = await api.get('/posts');
        const postWithNumericIds = response.data.map((post) => ({
          ...post,
          id: Number(post.id)
        }))
        setPosts(postWithNumericIds)
      }catch(err){
        if(err.response){
          console.log(err.response.data);
          console.log(err.response.status);
          console.log(err.response.headers);
        }else {
          console.log(`Error: ${err.message}`);
        }
      }
    }
    fetchPosts()
  }, []);

  useEffect(() => {
    const filteredResults = posts.filter((post) => 
      post.body.toLowerCase().includes(search.toLowerCase()) || 
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.createdAt.toLowerCase().includes(search.toLowerCase()) ||
      post.updatedAt.toLowerCase().includes(search.toLowerCase())
    );
    setSearchResults(filteredResults.reverse());
  }, [posts, search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ids=posts.map((post) => Number(post.id));
    const id = posts.length > 0 ? Math.max(...ids) + 1 : 1;
    const datetime = format(new Date(), 'MMMM dd, yyyy - h:mm:ss a');
    const newPost = {
      id: String(id), 
      title: postTitle[0].toUpperCase() + postTitle.slice(1),
      createdAt: datetime,
      updatedAt: undefined,
      body: postBody[0].toUpperCase() + postBody.slice(1)
    }
    try{
      const response = await api.post('/posts', newPost);
      const postWithNumericId = {
        ...response.data,
        id: Number(response.data.id)
      }
      const allPosts = [...posts, postWithNumericId];
      setPosts(allPosts);
      setPostTitle('');
      setPostBody('');
      navigate('/');
    }catch(err){
      console.log(`Error: ${err.message}`);
    }
  }

  const handleEdit = async(post) => {
    const id = post.id;
    const datetime = format(new Date(), 'MMMM dd, yyyy - h:mm:ss a');
    const updatedPost = {
      id: String(id),
      title: editTitle[0].toUpperCase() + editTitle.slice(1),
      createdAt: post.createdAt,
      updatedAt: datetime,
      body: editBody[0].toUpperCase() + editBody.slice(1)
    };
    try{
      const response = await api.put(`/posts/${Number(id)}`, updatedPost);
      setPosts(posts.map((post) => post.id === Number(id) ? {...response.data} : post));
      setEditTitle('');
      setEditBody('');
      navigate(`/post/${id}`);
    }catch(err){
      console.log(`Error: ${err.message}`);
    }
  }

  const handleDelete = async (id) => {
    try{
      await api.delete(`posts/${Number(id)}`)
      const updatedPosts = posts.filter((post) => Number(post.id) !== Number(id));
      setPosts(updatedPosts);
      navigate('/');
    }catch(err){
      console.log(`Error: ${err.message}`);
    }
  }

  return (
    <div className="App">
      <Header 
        title={'Social Media'}
        width={width}
      />
      <Nav 
        search={search} 
        setSearch={setSearch}
      />
      <Routes>
        <Route path='/' element={<Home 
          searchResults={searchResults}/>} 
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
    </div>
  );
}

export default App;
