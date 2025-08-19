import "bootstrap/dist/css/bootstrap.min.css";
import "@/app/globals.css"; 
import Image from "next/image";
import Link from "next/link";
import Nav from "./Components/nav";
import Footer from "./Components/footer";

export default function Home() {
  return (
    <>
     
      <Title/>
    </>
  );
}

function Title(){
  return(
    <>
    <div className="background">
   
    <div className="header-box d-flex align-items-center justify-content-between">
  
    <div></div>

    <h1 className="m-0 flex-grow-1 text-center">Bright Path Platform</h1>

    <div className="header-logo">
        <img src="images/logoo.png" alt="Logo"></img>
    </div>
</div>
   <Nav/>
    <Hero/>
</div>
 
    </>
  )
}

function Hero() {
  return (
    <div className="background">
    <section
      className="hero-section d-flex align-items-center text-center text-white"
      style={{
        height: "80vh",
        background: "url('https://source.unsplash.com/1600x900/?education,books') center/cover no-repeat"
      }}
    >
      <div className="container">
        <h1 className="display-4 font-weight-bold">Learn Anytime, Anywhere</h1>
        <p className="lead mb-4">Join thousands of learners and start your journey today.</p>
        <a href="/Courses" className="btn btn-lg me-3" style={{ backgroundColor: '#133d7d', color: '#fff', border: 'none' }}>Browse Courses</a>
        <a href="/Categories" className="btn btn-outline-light btn-lg">Get Started</a>
      </div>
    </section>
    <div className="container">
  <hr></hr>
</div>
 <About />
    </div>
  );
}

function About() {
  return (
    <>
    <div className="background">
    <section id="about" className="py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1 className="">About Bright Path</h1>
            <p>
              Our website is a modern e-learning platform dedicated to providing
              high-quality, affordable training in technology, business, and creative fields.
              Whether you're a beginner or an experienced professional, our interactive courses
              are designed to help you learn efficiently and achieve your career goals.
            </p>
            <h5 className="mt-4">System Requirements</h5>
            <ul>
              <li>A laptop or desktop computer (Windows, macOS, or Linux)</li>
              <li>Stable internet connection</li>
              <li>Modern web browser (Chrome, Firefox, Edge, Safari)</li>
              <li>Basic computer knowledge</li>
            </ul>
          </div>
          <div className="col-md-6">
            <Image
              src="/images/istockphoto-1816608256-612x612.jpg"
              alt="About Bright Path"
              className="img-fluid rounded shadow"
              width={500}
              height={310}
            />
          </div>
        </div>
      </div>
    </section>
     <Footer />
    </div>
    
     </>
  );
}

