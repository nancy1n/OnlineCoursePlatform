import React from 'react'
import Link from 'next/link'

export default function Footer() {

    return (

  <footer className="custom-footer">
      <div className="container text-center text-md-left">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase">MyCourses</h5>
            <p>Empowering learners worldwide with high-quality online courses.</p>
          </div>
            <div className="col-md-4 mb-4">
        <h5 className="text-uppercase">Quick Links</h5>
        <ul className="list-unstyled">

          <li>
          <Link href="/">Home</Link>
          </li>

          <li>
          <Link  href="/Courses">Courses</Link>
          </li>
          <li>
            <Link  href="/Categories">Categories</Link>
          </li>

          <li>
           <Link  href="/Instructors">Instructors</Link>
          </li>

          <li>
          <Link  href="/feedback+join">Feedbacks</Link>
          </li>
        </ul>
      </div>
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase">Contact Us</h5>
            <ul className="list-unstyled">
              <li>Email: BrightPath@gmail.com</li>
              <li>Phone: 01234567891</li>
              <li>Location: New Cairo, Cairo</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        © 2025 MyCourses. All Rights Reserved.
      </div>
    </footer>


   
  )
}