import React, { useState } from 'react';
import { Search, Filter, ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { CATEGORIES } from '../data/tasks';
import TaskDetail from './TaskDetail';

const TaskList = () => {
  const { tasks, toggleTask } = useTasks();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedTask, setSelectedTask] = useState(null);

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filter === 'all' ? true : (filter === 'completed' ? task.completed : !task.completed);
    const matchesCategory = categoryFilter === 'all' ? true : task.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className="task-list-view animate-fade-in">
      <header className="view-header">
        <h2 className="view-title">Learning Roadmap</h2>
        <p className="view-subtitle">全150タスクの進捗を管理します。</p>
      </header>

      <div className="filter-bar">
        <div className="search-input">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="filters">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">すべて表示</option>
            <option value="active">未完了</option>
            <option value="completed">完了済み</option>
          </select>

          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="all">すべてのカテゴリ</option>
            {Object.entries(CATEGORIES).map(([key, val]) => (
              <option key={key} value={key}>{val.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="tasks-container">
        {filteredTasks.map(task => (
          <div 
            key={task.id} 
            className={`task-item-card ${task.completed ? 'completed' : ''}`}
            onClick={() => setSelectedTask(task)}
          >
            <button 
              className="task-check" 
              onClick={(e) => {
                e.stopPropagation();
                toggleTask(task.id);
              }}
            >
              {task.completed ? <CheckCircle2 size={20} color="#10b981" /> : <Circle size={20} color="#cbd5e1" />}
            </button>
            <div className="task-info">
              <span className="task-phase">{task.phase}</span>
              <h4 className="task-title">{task.title}</h4>
              <span className="task-category" style={{ color: CATEGORIES[task.category]?.color }}>
                {CATEGORIES[task.category]?.label}
              </span>
            </div>
            <ChevronRight size={18} className="chevron" />
          </div>
        ))}
      </div>

      {selectedTask && (
        <TaskDetail task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
    </div>
  );
};

export default TaskList;
