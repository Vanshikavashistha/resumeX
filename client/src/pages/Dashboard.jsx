import { FilePenIcon, PlusIcon, UploadCloudIcon, TrashIcon, Pencil, XIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { dummyResumeData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'


function Dashboard() {

  const colors = ['#818CF8', '#22D3EE', '#FBBF24', '#34D399', '#F472B6'];


  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState('');
  const [resume, setResume] = useState(null);
  const [editResumeId, setEditResumeId] = useState('');
  const navigate = useNavigate();

  const loadAllResumes = async () => {
    setAllResumes(dummyResumeData);
  };

  const createResume = async (e) => {
    e.preventDefault();
    setShowCreateResume(false);
    navigate(`/app/builder/res123`);
  };

  const uploadResume = async (e) => {
    e.preventDefault();
    setShowUploadResume(false);
    navigate(`/app/builder/res123`);
  };

  const editTitle = async (e) => {
    e.preventDefault();
    // add update logic later
    setEditResumeId('');
  };

  const deleteResume = async (resumeId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this resume?");
    if (confirmDelete) {
      setAllResumes(prev => prev.filter(resume => resume._id !== resumeId));
    }
  };

  useEffect(() => {
    loadAllResumes();
  }, []);

  return (
    <div className='bg-black'>
      <div className='max-w-7xl mx-auto px-4 py-8'>
        <p className='text-sm font-medium mb-6 bg-clip-text text-transparent sm:hidden'>
          Welcome, Jane Doe
        </p>

        {/* Create and Upload Buttons */}
        <div className='flex gap-6 text-align-center justify-center sm:justify-start flex-wrap'>
          <button
            onClick={() => setShowCreateResume(true)}
            className='w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-white border border-dashed border-indigo- group hover:border-indigo-300 hover:shadow-lg transition-all duration-300 cursor-pointer'
          >
            <PlusIcon className='size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white rounded-full' />
            <p className='text-med text-white group-hover:text-indigo-600 transition-all duration-600'>Create Resume</p>
          </button>

          <button
            onClick={() => setShowUploadResume(true)}
            className='w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-white border border-dashed border-indigo group hover:border-indigo-300 hover:shadow-lg transition-all duration-300 cursor-pointer'
          >
            <UploadCloudIcon className='size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white rounded-full' />
            <p className='text-med text-white group-hover:text-indigo-600 transition-all duration-600'>Upload Resume</p>
          </button>
        </div>

        <hr className='border-slate-300 my-6 sm:w-[305px]' />

        {/* Resume Cards */}
        <div className='grid grid-cols-2 sm:flex flex-wrap gap-4'>
          {allResumes.map((resume, index) => {
            const baseColor = colors[index % colors.length];
            return (
              <button
                key={index}
                className='relative group w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-white border border-slate-300 hover:shadow-lg transition-all duration-300 cursor-pointer'
                style={{
                  background: `linear-gradient(135deg, ${baseColor}10, ${baseColor}40)`,
                  borderColor: baseColor + '40'
                }}
              >
                <FilePenIcon
                  className='size-7 group-hover:scale-105 transition-all cursor-pointer'
                  style={{ color: baseColor }}
                  onClick={(e) => {
                    e.stopPropagation(); // prevent triggering the parent button
                    navigate(`/app/builder/${resume._id || 'res123'}`);
                  }}
                />
                <p
                  className='text-sm group-hover:scale-105 transition-all px-2 text-center cursor-pointer'
                  style={{ color: baseColor + '90' }}
                  onClick={() => navigate(`/app/builder/${resume._id || 'res123'}`)}
                >
                  {resume.title}
                </p>
                <p className='absolute bottom-1 text-[11px] text-slate-400 group-hover:text-slate-500 transition-all duration-300 px-2 text-center'>
                  Updated on {new Date(resume.updatedAt).toLocaleDateString()}
                </p>

                <div className='absolute top-1 right-1 hidden group-hover:flex items-center'>
                  <TrashIcon
                    onClick={(e) => { e.stopPropagation(); deleteResume(resume._id); }}
                    className='size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors'
                  />
                  <Pencil
                    onClick={(e) => { e.stopPropagation(); setEditResumeId(resume._id); setTitle(resume.title); }}
                    className='size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors'
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Modals */}
        {/* Create Resume Modal */}
        {showCreateResume && (
          <form
            onSubmit={createResume}
            className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center'
          >
            <div onClick={(e) => e.stopPropagation()} className='relative bg-black text-white border shadow-md rounded-lg w-full max-w-sm p-6'>
              <h2 className='text-xl font-bold mb-4'>Create Resume</h2>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type='text'
                placeholder='Enter Resume Title'
                className='w-full px-4 py-2 mb-4 border rounded focus:border-indigo-600 ring-indigo-600'
                required
              />
              <button className='w-full py-2 bg-indigo-600 hover:bg-indigo-700 transition text-white rounded'>
                Create Resume
              </button>
              <XIcon
                className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors'
                onClick={() => { setShowCreateResume(false); setTitle(''); }}
              />
            </div>
          </form>
        )}

        {/* Upload Resume Modal */}
        {showUploadResume && (
          <form
            onSubmit={uploadResume}
            className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center'
          >
            <div onClick={(e) => e.stopPropagation()} className='relative  bg-black text-white border shadow-md rounded-lg w-full max-w-sm p-6'>
              <h2 className='text-xl font-bold mb-4'>Upload Resume</h2>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type='text'
                placeholder='Enter Resume Title'
                className='w-full px-4 py-2 mb-4 border rounded focus:border-indigo-600 ring-indigo-600'
                required
              />
              <div>
                <label htmlFor='resume-input' className='block text-sm text-slate-700'>
                  Select Resume File
                  <div className='flex flex-col items-center justify-center gap-2 border group text-slate-400 border-slate-400 border-dashed rounded-md p-4 py-10 my-4 hover:border-indigo-500 hover:text-indigo-700 cursor-pointer transition-colors'>
                    {resume ? (
                      <p className='text-indigo-600'>{resume.name}</p>
                    ) : (
                      <>
                        <UploadCloudIcon className='size-14 stroke-1' />
                        <p>Upload Resume</p>
                      </>
                    )}
                  </div>
                </label>
                <input
                  type='file'
                  id='resume-input'
                  accept='.pdf'
                  hidden
                  onChange={(e) => setResume(e.target.files[0])}
                />
              </div>
              <button className='w-full py-2 bg-indigo-600 hover:bg-indigo-700 transition text-white rounded'>
                Upload Resume
              </button>
              <XIcon
                className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors'
                onClick={() => { setShowUploadResume(false); setTitle(''); setResume(null); }}
              />
            </div>
          </form>
        )}

        {/* Edit Resume Title Modal */}
        {editResumeId && (
          <form
            onSubmit={editTitle}
            className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center'
          >
            <div onClick={(e) => e.stopPropagation()} className='relative  bg-black text-white border shadow-md rounded-lg w-full max-w-sm p-6'>
              <h2 className='text-xl font-bold mb-4'>Edit Resume Title</h2>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type='text'
                placeholder='Enter Resume Title'
                className='w-full px-4 py-2 mb-4 border rounded focus:border-indigo-600 ring-indigo-600'
                required
              />
              <button className='w-full py-2 bg-indigo-600 hover:bg-indigo-700 transition text-white rounded'>
                Update
              </button>
              <XIcon
                className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors'
                onClick={() => { setEditResumeId(''); setTitle(''); }}
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
