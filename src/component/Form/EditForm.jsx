// import React, { useState } from 'react';
// import"./Form.css"
// import Modal from '../UI/Modal';

// const EditBlogModal = ({ blog, onSave, onClose }) => {
//     const [title, setTitle] = useState(blog.title);
//     const [desc, setDesc] = useState(blog.description);
//     const [image, setImage] = useState(blog.image);

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         onSave({ ...blog, title, description: desc, image });
//     };

//     return (
//         <Modal onCloseBtn={props.onCloseBtn}>
//             <div className="modal">
//                 <form onSubmit={handleSubmit}>
//                     <input value={title} onChange={e => setTitle(e.target.value)} />
//                     <input value={image} onChange={e => setImage(e.target.value)} />
//                     <textarea value={desc} onChange={e => setDesc(e.target.value)} />
//                     <button type="submit">Save</button>
//                     <button type="button" onClick={onClose}>Cancel</button>
//                 </form>
//             </div>
//         </Modal>
//     );
// };

// export default EditBlogModal;