// App.js - Main component using use() hook for async data
import { Suspense, useState } from 'react';
import UserGallery from './components/UserGallery';
import LoadingState from './components/LoadingState';
import { createUsersPromise } from './services/userService';
import './App.css';

function App() {
  const [usersPromise] = useState(() => createUsersPromise());

  return (
    <Suspense fallback={<LoadingState />}>
      <UserGallery usersPromise={usersPromise} />
    </Suspense>
  );
}

export default App;