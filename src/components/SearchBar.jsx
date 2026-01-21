import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';

const SearchBar = () => {
    const dispatch = useDispatch();
    const [text , setText] = useState('');
    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(setQuery(text));
        console.log("Searching for ", text);
        setText('');
    }
  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex bg-gray-900 gap-5 py-10 px-14'>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} required placeholder='Search anything...' className='w-full border-2 px-6 py-3 text-xl rounded outline-none' />
        <button className='border p-2 rounded-2xl cursor-pointer active:scale-95'>Search</button>
      </form>
    </div>
  )
}

export default SearchBar
