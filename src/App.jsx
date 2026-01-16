import {BrowserRouter} from 'react-router-dom';

import {About, Contact, Experience, Feedbacks, Hero, 
  Navbar, Tech, Works, StarsCanvas, Footer,
  Newsletter} from './components';
const App = () => {

  return (
    <>
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <div className="bg-hero-pattern bg-cover
        bg-no-repeat bg-center">
          <Navbar/>
          <Hero/>

        </div>
        <About/>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <Works/>
        <Experience/>
        <br></br>
        <br></br>

        <Tech/>
        <br></br>
        <br></br>
        <br></br>





        <Feedbacks/>
        <Newsletter/>
        <div className="relative z-0">
          <Contact/>
          <StarsCanvas/>
          <br></br>
          <br></br>
          <Footer/>
        </div>
      </div>
    </BrowserRouter>
    </>
  )
}

export default App
