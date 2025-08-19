import "bootstrap/dist/css/bootstrap.min.css";
import "@/app/globals.css";
import Link from "next/link";
import Nav from "../Components/nav";
import Footer from "../Components/footer";
import Intro from "../Components/intro";

export default function Instructors (){
    return(
<>

  <Intro/>
    <Nav/>

    <div className="container  mt-5">
      <h2 className="text-center feedback-title">Meet Our Instructors</h2>
    </div>


<section className="instructors-section container">
      <div className="row">

        {/* Instructor 1 */}
        <div className="col-lg-3 col-6 my-3">
          <div className="custom-card" style={{ height: '400px' }}>
            <img 
              src="/images/39333728-a271-44f8-8ef6-41c1ca7efe44.jpg"
              alt="Frank Kane"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <h5 className="text-center mt-2">Frank Kane</h5>
            <p className="text-center mb-1">UI/UX Essentials Instructor</p>
            <small className="text-center d-block text-muted">
              5+ years designing user-friendly interfaces
            </small>
          </div>
        </div>

        {/* Instructor 2 */}
        <div className="col-lg-3 col-6 my-3">
          <div className="custom-card" style={{ height: '400px' }}>
            <img
              src="/images/a2de6da7-d94b-4eae-88df-37781e37e329.jpg"
              alt="Paulo Dichone"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <h5 className="text-center mt-2">Paulo Dichone</h5>
            <p className="text-center mb-1">Python Instructor</p>
            <small className="text-center d-block text-muted">
              Specialist in backend systems & APIs
            </small>
          </div>
        </div>

        {/* Instructor 3 */}
        <div className="col-lg-3 col-6 my-3">
          <div className="custom-card" style={{ height: '400px' }}>
            <img
              src="/images/487829a4-506f-423c-bc09-9da6e15e3b6a.jpg"
              alt="Deborah Riege"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <h5 className="text-center mt-2">Deborah Riege</h5>
            <p className="text-center mb-1">Digital Marketing Instructor</p>
            <small className="text-center d-block text-muted">
              Expert in SEO and social media strategy
            </small>
          </div>
        </div>

        {/* Instructor 4 */}
        <div className="col-lg-3 col-6 my-3">
          <div className="custom-card" style={{ height: '400px' }}>
            <img
              src="/images/WhatsApp Image 2025-08-11 at 20.00.55_810f8372.jpg"
              alt="James Smith"
              className="card-img-top instructor-img"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <h5 className="text-center mt-2">James Smith</h5>
            <p className="text-center mb-1">Cloud Computing Instructor</p>
            <small className="text-center d-block text-muted">
              AWS Certified Solutions Architect
            </small>
          </div>
        </div>

        {/* Instructor 5 */}
        <div className="col-lg-3 col-6 my-3">
          <div className="custom-card" style={{ height: '400px' }}>
            <img
              src="/images/WhatsApp Image 2025-08-11 at 20.00.54_6dc4572c.jpg"
              alt="Noah Johnson"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <h5 className="text-center mt-2">Noah Johnson</h5>
            <p className="text-center mb-1">Data Science Instructor</p>
            <small className="text-center d-block text-muted">
              Specialist in AI & predictive analytics
            </small>
          </div>
        </div>

        {/* Instructor 6 */}
        <div className="col-lg-3 col-6 my-3">
          <div className="custom-card" style={{ height: '400px' }}>
            <img
              src="/images/e730f61b-16ad-4c7e-888f-ae4c65c6a44a.jpg"
              alt="Michael Chen"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <h5 className="text-center mt-2">Michael Chen</h5>
            <p className="text-center mb-1">Mobile App Development</p>
            <small className="text-center d-block text-muted">
              Full-stack mobile engineer & mentor
            </small>
          </div>
        </div>

        {/* Instructor 7 */}
        <div className="col-lg-3 col-6 my-3">
          <div className="custom-card" style={{ height: '400px' }}>
            <img
              src="/images/WhatsApp Image 2025-08-13 at 12.56.19 PM.jpeg"
              alt="Mike Zhang"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <h5 className="text-center mt-2">Mike Zhang</h5>
            <p className="text-center mb-1">Artificial Intelligence Instructor</p>
            <small className="text-center d-block text-muted">
              Expert in ML algorithms & NLP
            </small>
          </div> 
        </div>  

        {/* Instructor 8 */}
        <div className="col-lg-3 col-6 my-3">
          <div className="custom-card" style={{ height: '400px' }}>
            <img
              src="/images/WhatsApp Image 2025-08-11 at 20.14.33_48b3dafb.jpg"
              alt="David Lee"
              style={{ width: '100%', height: '250px', objectFit: 'cover' }}
            />
            <h5 className="text-center mt-2">David Lee</h5>
            <p className="text-center mb-1">
              HTML & CSS & JavaScript Instructor
            </p>
            <small className="text-center d-block text-muted">
              Front-End Developer Specialist in HTML, CSS, JavaScript & React
            </small>
          </div>
        </div>

      </div>
    </section>

    


    
     



       

    <Footer/>
   
</>
     

      
       


    );
}