import Banner from "./components/Banner/Banner"
import Blog from "./components/Blog/Blog"
import Contact from "./components/Contact/Contact"
import Faq from "./components/Faq/Faq"
import Feature from "./components/Feature/Feature"
import Footer from "./components/Footer/Footer"
import Navbar from "./components/Navbar/Navbar"
import Project from "./components/Project/Project"
import Review from "./components/Review/Review"
import Work from "./components/Work/Work"

const App = () =>{
    return(
        <>
            <Navbar />
            <Banner />
            <Work />
            <Project />
            <Feature />
            <Review />
            <Faq />
            <Contact />
            <Blog />
            <Footer />
        </>
    )
}
export default App