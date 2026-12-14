import Footer from "./Footer"
import Navbar from "./Navbar"

export default function Layout({children}) {
    return (
        <div>
            <Navbar/>
            <div className="mb-15">
                {children}
            </div>
            <Footer/>
        </div>
    )
}