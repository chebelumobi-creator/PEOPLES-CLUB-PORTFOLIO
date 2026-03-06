import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div>
     <h1>Page not found</h1>
     <p>Go to<Link to='/'>Home</Link></p>

    </div>
  )
}

export default NotFound