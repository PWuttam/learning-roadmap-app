import React, { useState, useEffect } from 'react';
import { X, Save, CheckCircle2, Circle, MessageSquare } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { CATEGORIES } from '../data/tasks';

const TaskDetail = ({ task, onClose }) => {
  const { toggleTask, updateNote } = useTasks();
  const [note, setNote] = useState(task.note);

  useEffect(() => {
    setNote(task.note);
  }, [task]);

  const handleSaveNote = () => {
    updateNote(task.id, note);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content animate-slide-up" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}><X size={20} /></button>
        
        <header className="modal-header">
          <span className="phase-badge">{task.phase}</span>
          <div className="category-line" style={{ backgroundColor: CATEGORIES[task.category]?.color }}></div>
          <h2>{task.title}</h2>
        </header>

        <div className="modal-body">
          <section className="detail-section">
            <h3 className="section-label">説明</h3>
            <p className="description-text">{task.description}</p>
          </section>

          <section className="detail-section">
            <h3 className="section-label">
              <MessageSquare size={16} /> 学習メモ
            </h3>
            <textarea 
              className="note-area"
              placeholder="学んだことや、わからなかったことをメモしましょう..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onBlur={handleSaveNote}
            ></textarea>
            <p className="note-hint">※ 入力すると自動的に保存されます</p>
          </section>
        </div>

        <footer className="modal-footer">
          <button 
            className={`action-btn ${task.completed ? 'btn-outline' : 'btn-primary'}`}
            onClick={() => toggleTask(task.id)}
          >
            {task.completed ? (
              <><Circle size={18} /> 未完了に戻す</>
            ) : (
              <><CheckCircle2 size={18} /> 完了にする</>
            )}
          </button>
        </footer>
      </div>
    </div>
  );
};

export default TaskDetail;
