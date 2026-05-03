import React from 'react';
import { Routes, Route } from 'react-router-dom';

function Home() {
  const [apiStatus, setApiStatus] = React.useState('');
  React.useEffect(() => {
    fetch('http://localhost:4000/health')
      .then(res => res.json())
      .then(data => setApiStatus(data.status))
      .catch(() => setApiStatus('API not reachable'));
  }, []);
  return (
    <div>
      <h1>Inventory Planner</h1>
      <p>Backend status: {apiStatus}</p>
    </div>
  );
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
