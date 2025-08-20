import React,{Fragment, useContext} from 'react'
import Modal from '../UI/Modal'
import "./Form.css"
import BlogContext from '../context/BlogContext'

const Form = (props) => {
    const blogCtxt= useContext(BlogContext);

    const onSubmitHandler=(e)=>{
        e.preventDefault();
        const title = e.target.title.value;
        const descp = e.target.description.value;
        const imgurl = e.target.image.value;

        const newBlog={
            id:new Date(),
            title:title,
            description: descp,
            image: imgurl
        }
        blogCtxt.addBlog(newBlog);
        props.onCloseBtn();
    };

    return (
        <Modal onCloseBtn={props.onCloseBtn}>
            <form onSubmit={onSubmitHandler} className="form">
                <div className='formInput'>
                    <label htmlFor='title'>Title:</label>
                    <input id="title" name="title"/>
                    <br/>
                    <label htmlFor='description'>Description:</label>
                    <input id="description" name="description"/>
                    <br/>
                    <label htmlFor='image'>Image URL:</label>
                    <input id="image" name="image"/>
                    <br/>
                </div>
                <button type='submit'>Post</button>
                <button onClick={props.onCloseBtn}>Close</button>
            </form>
        </Modal>
    )
}

export default Form