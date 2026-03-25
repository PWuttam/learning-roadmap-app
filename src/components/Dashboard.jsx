import React, { useState } from 'react';
import { CheckCircle2, Circle, BookOpen, Clock, Zap } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { CATEGORIES } from '../data/tasks';
import TaskDetail from './TaskDetail';
import confetti from 'canvas-confetti';

const Dashboard = () => {
  const { stats, toggleTask } = useTasks();
  const [selectedTask, setSelectedTask] = useState(null);

  const handleToggle = (e, id) => {
    e.stopPropagation();
    toggleTask(id);
    if (!stats.todayTask.completed) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="dashboard-view animate-fade-in">
      <header className="view-header">
        <h2 className="view-title">Welcome back!</h2>
        <p className="view-subtitle">今日も一歩ずつ、理想のキャリアへ近づきましょう。</p>
      </header>

      <div className="dashboard-grid">
        {/* Today's Task Card */}
        <section className="dashboard-card today-card">
          <div className="card-header">
            <h3 className="card-title">今日のタスク</h3>
            <span className="badge-today">REQUIRED</span>
          </div>
          {stats.todayTask ? (
            <div className="today-content" onClick={() => setSelectedTask(stats.todayTask)}>
              <div className="today-main">
                <button 
                  className={`check-btn ${stats.todayTask.completed ? 'completed' : ''}`}
                  onClick={(e) => handleToggle(e, stats.todayTask.id)}
                >
                  {stats.todayTask.completed ? <CheckCircle2 size={32} /> : <Circle size={32} />}
                </button>
                <div className="today-text">
                  <span className="category-tag" style={{ backgroundColor: CATEGORIES[stats.todayTask.category]?.color }}>
                    {CATEGORIES[stats.todayTask.category]?.label}
                  </span>
                  <h4>{stats.todayTask.title}</h4>
                  <p>{stats.todayTask.description}</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="no-tasks">お疲れ様です！すべてのタスクを完了しました。</p>
          )}
        </section>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="dashboard-card stat-card">
            <div className="stat-icon" style={{ background: '#e0f2fe', color: '#0ea5e9' }}>
              <Clock size={20} />
            </div>
            <div className="stat-info">
              <span className="stat-label">Progress</span>
              <span className="stat-value">{stats.progress}%</span>
            </div>
          </div>
          <div className="dashboard-card stat-card">
            <div className="stat-icon" style={{ background: '#fef3c7', color: '#d97706' }}>
              <Zap size={20} />
            </div>
            <div className="stat-info">
              <span className="stat-label">Streak</span>
              <span className="stat-value">{stats.streak} Days</span>
            </div>
          </div>
          <div className="dashboard-card stat-card">
            <div className="stat-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>
              <BookOpen size={20} />
            </div>
            <div className="stat-info">
              <span className="stat-label">Tasks</span>
              <span className="stat-value">{stats.completed} / {stats.total}</span>
            </div>
          </div>
        </div>

        {/* Motivation Card */}
        <section className="dashboard-card promo-card">
          <h3>モチベーションを保つコツ</h3>
          <p>「30分だけ」と決めてパソコンを開くことが、習慣化の第一歩です。小さな成功を積み上げましょう！</p>
        </section>
      </div>

      {selectedTask && (
        <TaskDetail task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
    </div>
  );
};

export default Dashboard;
