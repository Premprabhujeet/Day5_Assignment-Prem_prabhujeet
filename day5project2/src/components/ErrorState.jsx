// Error fallback component
function ErrorState({ message }) {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <h2>Unable to Load Users</h2>
      <p>{message}</p>
    </div>
  );
}

export default ErrorState;