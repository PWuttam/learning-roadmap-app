import React from 'react';
import { useTasks } from './context/TaskContext';
import Dashboard from './components/Dashboard';
import TaskList from './components/TaskList';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
  const { activeTab } = useTasks();

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        {activeTab === 'dashboard' ? <Dashboard /> : <TaskList />}
      </main>
    </div>
  );
}

export default App;
