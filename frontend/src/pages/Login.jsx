import { FcGoogle } from "react-icons/fc";

function Login() {

    return (
        <div className='flex flex-col items-center justify-center m-14'>
            <div className='signin-card'>
                <h1 className='text-white text-3xl sm:text-4xl font-semibold'>Welcome to Task Flow</h1>
                <a className='mt-14 btn-auth flex items-center justify-center ' href="https://todo-app-mern-stack-ex8s.onrender.com/api/auth/google"><FcGoogle className='mr-4 text-lg sm:text-xl' /> Sign in with Google</a>
            </div>

        </div>
    );
}

export default Login;