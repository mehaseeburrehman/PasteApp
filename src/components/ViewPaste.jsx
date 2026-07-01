
import React, { use, useEffect } from 'react'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { updateToPaste, addToPaste } from '../redux/paste_Slice';
import toast from 'react-hot-toast';

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p._id === id);

  console.log("Final paste is ", paste);

  return (
    <div>
      <div className='flex flex-row gap-7 place-content-center'>
        <input
          className='p-2 rounded-2xl mt-2'
          type="text"
          placeholder='Enter Title Here'
          value={paste.title}
          disabled
          onChange={(e) => setTitle(e.target.value)}
        />
        {/* <button onClick={createPaste}
                    className='p-2 rounded-2xl mt-2 bg-amber-500 text-white hover:bg-amber-600'>
                    {
                        pasteId ? "Update Paste" : "Create Paste"
                    }
                </button> */}
      </div>
      <div className='flex flex-col place-content-center items-center'>
        <textarea
          className='rounded-2xl mt-4 min-w-200 p-2 bg-amber-100'
          placeholder='Enter Content Here'
          value={paste.content}
          disabled
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </div>
  )
}

export default ViewPaste
