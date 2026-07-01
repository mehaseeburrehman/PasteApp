import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromPaste } from '../redux/paste_Slice';
import toast from 'react-hot-toast';
const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();
  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId));
    console.log(`Delete paste with ID: ${pasteId}`);
  }

  async function handleShare(paste) {
    const shareUrl = `${window.location.origin}/pastes/${paste?._id}`;
    const shareData = {
      title: paste?.title || 'Paste',
      text: paste?.content || '',
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        toast.success('Paste shared successfully!');
        return;
      }

      await navigator.clipboard.writeText(shareUrl);
      toast.success('Share link copied to clipboard!');
    } catch (error) {
      console.error('Share failed:', error);
      toast.error('Unable to share paste.');
    }
  }

  return (
    <div className='mx-auto max-w-4xl px-4 py-6'>
      <div className='mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight text-slate-900'>All Pastes</h1>
          <p className='mt-1 text-sm text-slate-500'>Search, edit, view, copy, or delete your saved pastes.</p>
        </div>

        <input
          className='w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200 sm:max-w-sm'
          type="search"
          placeholder='Search pastes'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className='space-y-4'>
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <article
              key={paste._id}
              className='rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md'
            >
              <div className='flex flex-wrap justify-end gap-2'>
                <Link
                  to={`/?pasteId=${paste?._id}`}
                  className='rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-blue-700'
                >
                  ✏️ Edit
                </Link>

                <Link
                  to={`/pastes/${paste?._id}`}
                  className='rounded-lg bg-slate-700 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800'
                >
                  👁️ View
                </Link>

                <button
                  onClick={() => handleDelete(paste?._id)}
                  className='rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-red-700'
                >
                  🗑️ Delete
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste.content)
                    toast.success('Content copied to clipboard!')
                  }}
                  className='rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-700'
                >
                  📋 Copy
                </button>

                <button
                  onClick={() => handleShare(paste)}
                  className='rounded-lg bg-amber-500 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-amber-600'
                >
                  🔗 Share
                </button>
              </div>

              <div className='mt-5 flex flex-col gap-2'>
                <h2 className='text-xl font-semibold text-slate-900'>{paste.title}</h2>
                <p className='whitespace-pre-wrap text-sm leading-6 text-slate-600'>{paste.content}</p>
              </div>

              <div className='mt-4 text-xs text-slate-400'>{paste.createdAt}</div>
            </article>
          ))
        ) : (
          <div className='rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center text-slate-500'>
            No pastes found.
          </div>
        )}
      </div>
    </div>
  )
}

export default Paste
