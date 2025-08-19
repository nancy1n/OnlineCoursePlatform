import React from 'react'
import Link from 'next/link'
export default function Nav() {
  return (
       <>
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNavDropdown"
        aria-controls="navbarNavDropdown"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNavDropdown">
        <ul className="navbar-nav">
          <li className="nav-item active">
           <Link className="nav-link" href="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" href="/Courses">Courses</Link>
          </li>
          <li className="nav-item">
           <Link className="nav-link" href="/Categories">Categories</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" href="/Instructors">Instructors</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" href="/Feedback">Feedback</Link>
          </li>
        </ul>
      </div>
    </nav>
    </>
  )
}