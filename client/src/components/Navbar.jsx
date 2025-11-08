import React, { use } from 'react'
import { Link , useNavigate} from 'react-router-dom'


function Navbar() {
    const user ={name: "John Doe"}; // Placeholder for user authentication state
    const navigate = useNavigate();
    const logoutUser = () => {
        navigate('/');
        
    };

  return (
    <div className='shadow bg-black'>
        <nav className='flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5 text-slate-800 transition-all'>
            <Link to='/' className='flex items-center'>
                <img src="/search.png" alt="logo" className='h-11 w-auto' />
                <span className="ml-2 text-slate-100 font-semibold text-lg">Resume.X</span>
            
            </Link>
            <div className='flex items-center gap-4 text-slate-100 text-sm'>
                <p className='max-sm:hidden '>Hi, {user?.name}</p>
                <button onClick={logoutUser} className= "px-6 py-2 bg-indigo-600 hover:bg-indigo-700 transition text-white rounded-md cursor-pointer">Logout</button>
            </div>

        </nav>
      
    </div>
  )
}

export default Navbar
