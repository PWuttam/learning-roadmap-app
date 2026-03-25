import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_TASKS } from '../data/tasks';

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('learning_roadmap_tasks');
    const parsed = saved ? JSON.parse(saved) : null;
    
    // 150件のタスクが反映されるように、件数が異なる場合は初期化する
    if (!parsed || parsed.length !== INITIAL_TASKS.length) {
      return INITIAL_TASKS;
    }
    return parsed;
  });

  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' or 'list'

  // 自動保存
  useEffect(() => {
    localStorage.setItem('learning_roadmap_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const updateNote = (id, note) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, note } : task
    ));
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    progress: Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) || 0,
    // 今日やるべきタスク（未完了でIDが一番小さいもの）
    todayTask: tasks.find(t => !t.completed) || tasks[tasks.length - 1],
    // 継続日数の計算（ここでは簡易的に完了数から算出、本来は日付データが必要）
    streak: tasks.filter(t => t.completed).length,
  };

  const resetTasks = () => {
    if (window.confirm('学習データをすべてリセットして、初期ロードマップ（150件）に戻しますか？')) {
      localStorage.removeItem('learning_roadmap_tasks');
      setTasks(INITIAL_TASKS);
      alert('リセットしました！');
    }
  };

  const value = {
    tasks,
    setTasks,
    toggleTask,
    updateNote,
    resetTasks,
    stats,
    activeTab,
    setActiveTab
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
