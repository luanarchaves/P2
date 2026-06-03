import { useEffect } from 'react';
import Routes from './src/navigation/routes';
import { createTable } from './src/database/database';

export default function App() {
  useEffect(() => {
    createTable();
  }, []);

  return <Routes />;
}