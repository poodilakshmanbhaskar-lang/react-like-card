import { useState } from 'react'
import './Card.css'

// `title` comes in as a prop from App — this component doesn't know
// or care what the title is, it just displays whatever it's given.
// `liked` is local state, owned and managed entirely by this component
// via the useState hook.
function Card({ title }) {
  const [liked, setLiked] = useState(false)

  function toggleLike() {
    setLiked((prevLiked) => !prevLiked)
  }

  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>

      <span className={`card-label ${liked ? 'liked' : 'not-liked'}`}>
        {liked ? 'Liked' : 'Not Liked'}
      </span>

      <button
        className={`card-like-btn ${liked ? 'active' : ''}`}
        onClick={toggleLike}
      >
        {liked ? '♥ Unlike' : '♡ Like'}
      </button>
    </div>
  )
}

export default Card
