import React from 'react';
import { LayoutDashboard, ListTodo, Trophy, RotateCcw } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

const Sidebar = () => {
  const { activeTab, setActiveTab, stats, resetTasks } = useTasks();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'list', label: 'Roadmap', icon: ListTodo },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container">
          <Trophy size={28} color="#3b82f6" />
          <h1 className="logo-text">Roadmap</h1>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="reset-btn" onClick={resetTasks}>
          <RotateCcw size={14} />
          <span>Reset Roadmap</span>
        </button>

        <div className="stats-mini">
          <p className="stats-label">Overall Progress</p>
          <div className="stats-value">{stats.progress}%</div>
          <div className="progress-mini-bar">
            <div className="progress-mini-fill" style={{ width: `${stats.progress}%` }}></div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
