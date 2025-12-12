import {useNavigate} from "react-router-dom"
import {useAuth} from "../../context/AuthContext.jsx";


function Navbar() {

    const {user, logout} = useAuth();

    let navigate = useNavigate();
    const loginButtonClick = () => {
        navigate('/login');
    }
    const logoutButtonClick = async () => {
        await logout();
        navigate('/');
    }
    const titleClick = () => {
        navigate('/');
    }

    return (
        <div className='flex items-center justify-center'>
            <nav className='navbar flex items-center justify-between'>
                <h1 onClick={titleClick} className='text-md sm:text-2xl text-white/70 2xl:text-3xl'>Task Flow</h1>
                {user ? (
                    <div className='flex items-center justify-between gap-3 sm:gap-8 2xl:gap-16'>
                        <div className='flex items-center justify-between gap-2 sm:gap-3 2xl:gap-5'>
                            <img src={user.picture} className='w-6 h-6 sm:w-8 sm:h-8 2xl:w-9 2xl:h-9 rounded-full' alt='avatar' referrerPolicy="no-referrer"/>
                            <div>
                                <p className='text-white text-xs sm:text-sm 2xl:text-base '>{user.name}</p>
                                <p className='text-white/70 text-xs 2xl:text-sm'>{user.email}</p>
                            </div>

                        </div>

                        <button onClick={logoutButtonClick} className='btn-logout'>Logout</button>
                    </div>
                ) : (<button onClick={loginButtonClick} className='btn-login'>Sign In</button>)
                }
            </nav>
        </div>
    )

}

export default Navbar;