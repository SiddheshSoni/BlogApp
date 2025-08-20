
import { useState } from 'react';
import './App.css'
import Button from './component/Button/Button'
import Form from './component/Form/Form';
import BlogProvider from './component/context/BlogProvider';
import Blogs from './component/Blogs/Blogs';

function App() {
  const [showInput, setShowInput] = useState(true);

  const showInputFormHandler=()=> setShowInput(true);
  const hideInputFormHandler=()=> setShowInput(false);

  return (
    <BlogProvider>
      {showInput && <Form onCloseBtn={hideInputFormHandler}/>}
      <h1>Blog</h1>
      <Button onClick={showInputFormHandler}/>
      <hr />
      <Blogs/>
    </BlogProvider>
  )
}

export default App
