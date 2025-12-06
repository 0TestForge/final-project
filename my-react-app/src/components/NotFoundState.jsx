const NotFoundState = ({ word }) => {
  return (
    <div className="not-found-state">
      <div className="emoji">😕</div>
      <h2 className="not-found-title">No Definitions Found</h2>
      <p className="not-found-text">
        Sorry pal, we couldn't find definitions for the word you were looking for. You can try the search again at later
        time or head to the web instead.
      </p>
    </div>
  )
}

export default NotFoundState
