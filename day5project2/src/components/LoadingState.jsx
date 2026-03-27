// Loading fallback component
function LoadingState() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading users...</p>
    </div>
  );
}

export default LoadingState;