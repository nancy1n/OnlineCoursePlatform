import "bootstrap/dist/css/bootstrap.min.css";
import "@/app/globals.css";
import Link from "next/link";
import Nav from "../Components/nav";
import Footer from "../Components/footer";
import Intro from "../Components/intro";

export default function Courses() {
  return (
    <> 
<Intro/>
    

      <div className="background">
        {/* Call to the nav Component */}
      <Nav/>
     

<div className=" container my-4">
  
<div className="row">
    <div className="col-lg-3 col-6 my-3">
    <div className="custom-card "  style={{ height: "400px"}}>
    <img src="images\UIUXimage.jpg"  style={{width: "100%"}}></img>
    <h5>UX/UI Essential</h5>
    <p>Learn to design intuitive and visually appealing interfaces that enhance user experience across websites and mobile apps.</p>
    <p><strong>Duration:</strong> 45 hours</p>
    <p><strong>Price:</strong> $200</p>
  </div>
</div>

 
    <div className="col-lg-3 col-6 my-3">
    <div className="custom-card " style={{ height: "400px"}}>
    <img src="images\image.png" style={{width: "100%"}}></img>
    <h5>Python Course</h5>
    <p>Learn Python from scratch and build real-world projects. Perfect for beginners stepping into the programming world.</p>
    <p><strong>Duration:</strong> 35 hours</p>
    <p><strong>Price:</strong> $150</p>
  </div>
    </div>


    <div className="col-lg-3 col-6 my-3">
    <div className="custom-card " style={{ height: "400px"}}>
    <img src="images\best-digital-marketing-courses.webp" style={{width: "100%"}}></img>
    <h5>Digital Marketing</h5>
    <p>Develop the skills to plan, launch, and optimize online marketing campaigns that drive real business results.</p>
    <p><strong>Duration:</strong> 50 hours</p>
    <p><strong>Price:</strong> $100</p>
  </div>
    </div>

   
     <div className="col-lg-3 col-6 my-3">
    <div className="custom-card " style={{ height: "400px"}}>
    <img src="images\1647254200_resized-pic20.jpg" style={{width: "100%"}}></img>
  <h5>Cloud Computing</h5>
    <p>Master cloud services like AWS, Azure, and Google Cloud for deploying and managing applications.</p>
    <p><strong>Duration:</strong> 35 hours</p>
    <p><strong>Price:</strong> $150</p>
  </div>
    </div>
    
     <div className="col-lg-3 col-6 my-3">
    <div className="custom-card " style={{ height: "400px"}}>
    <img src="images\4930726_d4e9_5.webp"  style={{width: "100%"}}></img>   
  <h5>Data Science</h5>
   <p>Analyze and visualize data, build predictive models, and make informed business decisions using Python.</p>
    <p><strong>Duration:</strong> 30 hours</p>
    <p><strong>Price:</strong> $200</p>
  </div>
    </div>


     <div className="col-lg-3 col-6 my-3">
    <div className="custom-card " style={{height: "400px"}}>
    <img src="images\8e06a13c506c7d4d3ef7343b9a9dee2a.jpg"  style={{width: "100%"}}></img>
    <h5>Mobile App Development</h5>
    <p>Develop cross-platform mobile applications using Flutter, React Native, and native frameworks.</p>
    <p><strong>Duration:</strong> 50 hours</p>
    <p><strong>Price:</strong> $300</p>
  </div>
    </div>
    
     <div className="col-lg-3 col-6 my-3">
    <div className="custom-card " style={{height: "400px"}}>
    <img src="images\ai-artificial-intelligence-machine-learning-technology-big-data-analysis-deep-learning-neural-networks-background-with-circuit-board-connections-and-tech-icons-illustration-vector.jpg" style={{width: "100%"}}></img>
  <h5>Artificial Intelligence</h5>
    <p>Learn AI concepts, including neural networks, deep learning, and natural language processing.</p>
    <p><strong>Duration:</strong> 45 hours</p>
    <p><strong>Price:</strong> $250</p>
  </div>
    </div>
    
    <div className="col-lg-3 col-6 my-3">
    <div className="custom-card " style={{height: "400px"}}>
    <img src="images\fe572c47-1ca7-49ca-9c2f-5710f512e490.png"  style={{width: "100%"}}></img>
    <h5>HTML & CSS & JavaScript Fundamentals</h5>
    <p>Build responsive and visually appealing websites using HTML and CSS. Perfect for beginners starting their web journey.</p>
    <p><strong>Duration:</strong> 25 hours</p>
    <p><strong>Price:</strong> $150</p>
  </div>
    </div>
  
    </div>
  </div>


{/* Call the Footer Component */}
      <Footer/>
      </div>
    </>
  );
}