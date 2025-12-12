import Navbar from '../components/common/Navbar.jsx'
import Footer from '../components/common/Footer.jsx'

function MainLayout({ children }) {
    return (
        <div className='flex flex-col min-h-screen'>
            <Navbar />
            <main className='flex-1 my-24 '>{children}</main>
            <Footer />
        </div>
    );
}

export default MainLayout;