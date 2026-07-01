import React, { useEffect } from 'react'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { updateToPaste, addToPaste } from '../redux/paste_Slice';
import toast from 'react-hot-toast';

const Home = () => {
    const [title, setTitle] = useState("");
    const [value, setValue] = useState("");
    const [searchParams, setSearchParams] = useSearchParams();
    const pasteId = searchParams.get("pasteId");
    const dispatch = useDispatch();
    
    const allPastes=useSelector((state) => state.paste.pastes);
    useEffect(() => {
            if (pasteId) {
                const paste = allPastes.find((p) => p._id === pasteId);
                if (paste) {
                    setTitle(paste.title);
                    setValue(paste.content);
                }
            }
        }, [pasteId]);

    function createPaste() {
        const paste = {
            title: title,
            content: value,
            _id: pasteId || Date.now().toString(36), createdAt: new Date().toISOString(),
        }
        
        if (!title || !value) {
            toast.error("Please fill all the fields!");
            return;
        }
        if (pasteId) {
            //upadte
            dispatch(updateToPaste(paste));
        }
        else {
            //create
            dispatch(addToPaste(paste));
        }

        //after creation or updation
        setTitle('');
        setValue("");
        setSearchParams({});
    }
    
    return (
        <div>
            <div className='flex flex-row gap-7 place-content-center'>
                <input
                    className='p-2 rounded-2xl mt-2'
                    type="text"
                    placeholder='Enter Title Here'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button onClick={createPaste}
                    className='p-2 rounded-2xl mt-2 bg-amber-500 text-white hover:bg-amber-600'>
                    {
                        pasteId ? "Update Paste" : "Create Paste"
                    }
                </button>
            </div>
            <div className='flex flex-col place-content-center items-center'>
                <textarea
                    className='rounded-2xl mt-4 min-w-200 p-2 bg-amber-100'
                    placeholder='Enter Content Here'
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    rows={20}
                />
            </div>
        </div>
    )
}

export default Home
