import "bootstrap/dist/css/bootstrap.min.css";
import "@/app/globals.css";
import Link from "next/link";
import Nav from "../Components/nav";
import Footer from "../Components/footer";
import Intro from "../Components/intro";

export default function page() {
  return (
    <>
    <Intro/>
    <Nav/>

     {/* Student Feedback Section */}
      <section id="feedback" className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4 feedback-title">Student Feedbacks</h2>
          <div className="row">
            {/* Feedback 1 */}
            <div className="col-md-4 d-flex">
              <div
                className="card shadow-sm mb-4 w-100"
                style={{ minHeight: '200px' }}
              >
                <div className="card-body d-flex flex-column">
                  <p className="card-text">
                    “This platform helped me land a job in just 3 months! The lessons
                    were clear, the community was supportive, and the practice
                    projects gave me the confidence to apply my skills in real-world
                    scenarios.”
                  </p>
                  <h5 className="card-title mt-auto">— Alex T.</h5>
                </div>
              </div>
            </div>

            {/* Feedback 2 */}
            <div className="col-md-4 d-flex">
              <div
                className="card shadow-sm mb-4 w-100"
                style={{ minHeight: '200px' }}
              >
                <div className="card-body d-flex flex-column">
                  <p className="card-text">
                    “The courses are in-depth and easy to follow. The instructors break
                    down complex topics into simple steps, and the Q&A sections made me
                    feel like I was part of a live classroom. I gained skills I use every
                    day.”
                  </p>
                  <h5 className="card-title mt-auto">— Maria L.</h5>
                </div>
              </div>
            </div>

            {/* Feedback 3 */}
            <div className="col-md-4 d-flex">
              <div
                className="card shadow-sm mb-4 w-100"
                style={{ minHeight: '200px' }}
              >
                <div className="card-body d-flex flex-column">
                  <p className="card-text">
                    “Great value for money and very well-structured courses! The platform’s
                    mix of videos, quizzes, and assignments kept me engaged, and I was
                    able to see real progress in my knowledge and skills within a short
                    time.”
                  </p>
                  <h5 className="card-title mt-auto">— John K.</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section id="join-us" className="join-section">
        <div className="join-card">
          <h2>Join Our Learning Community</h2>
          <p>
            Get access to hundreds of online courses, expert mentors, and live sessions.
          </p>
          <a href="/">Join Now</a>
          
        </div>
      </section>
     
    <Footer/>

    </>
   
  )
}