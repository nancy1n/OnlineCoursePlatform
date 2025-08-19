import "bootstrap/dist/css/bootstrap.min.css";
import "@/app/globals.css";
import Link from "next/link";
import Nav from "../Components/nav";
import Footer from "../Components/footer";
import Intro from "../Components/intro";

export default function Categories(){
    return(

    <>

    <Intro/>

    {/* Call the  Nav Component */}
     <Nav/>

      {/* Cards Row 1 */}
      <div className="card-container">
        <div className="custom-card custom-card-categories">
          <img src="/images/images.jpg" alt="Programming Courses" />
          <h5>Programming Courses</h5>
          <p>
            From beginner-friendly coding tutorials to advanced software
            engineering, master the skills to build apps, websites, and more.
          </p>
        </div>

        <div className="custom-card custom-card-categories">
          <img
            src="/images/html-css-crash-course-lea-selar.co-6420c0b6379b4.png"
            alt="Web Development Courses"
          />
          <h5>Web Development Courses</h5>
          <p>
            Build responsive, high-performance websites and web apps — from HTML
            & CSS basics to advanced frameworks and backend systems.
          </p>
        </div>

        <div className="custom-card custom-card-categories">
          <img
            src="/images/1721900990 (1).png"
            alt="Design Courses"
          />
          <h5>Graphic Design Courses</h5>
          <p>
            Learn to craft beautiful, user-friendly designs — from stunning
            interfaces to impactful graphics — that captivate and engage.
          </p>
        </div>

        <div className="custom-card custom-card-categories">
          <img
            src="/images/istockphoto-1443560890-612x612.jpg"
            alt="Marketing Courses"
          />
          <h5>Digital Marketing Courses</h5>
          <p>
            Discover strategies to grow your audience, boost engagement, and
            turn ideas into successful brands through modern marketing.
          </p>
        </div>
      </div>

    
      <div className="card-container">
        <div className="custom-card custom-card-categories">
          <img
            src="/images/data-science-analytics-internet-and-technology-concept-concept-photo.jpg"
            alt="Data Science Courses"
          />
          <h5>Data Science</h5>
          <p>
            Analyze and visualize data, build predictive models, and make
            informed business decisions.
          </p>
        </div>

        <div className="custom-card custom-card-categories">
          <img src="/images/download (1).jpg" alt="Cybersecurity Courses" />
          <h5>Cybersecurity</h5>
          <p>
            Protect systems, networks, and data from digital attacks using the
            latest security tools.
          </p>
        </div>

        <div className="custom-card custom-card-categories">
          <img
            src="/images/mba-master-business-administration-education-600nw-2597682237.webp"
            alt="Business Courses"
          />
          <h5>Business & Management</h5>
          <p>
            Master leadership, entrepreneurship, and management skills for
            career growth.
          </p>
        </div>

        <div className="custom-card custom-card-categories">
          <img
            src="/images/istockphoto-1628291798-612x612.jpg"
            alt="AI & Machine Learning"
          />
          <h5>AI & Machine Learning</h5>
          <p>
            Build intelligent systems and explore deep learning, neural
            networks, and AI tools.
          </p>
        </div>
      </div>

      {/* Call the Footer Component */}
      <Footer/>
    </>
  );
}  

        
 