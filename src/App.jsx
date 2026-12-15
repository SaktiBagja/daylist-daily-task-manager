
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // State untuk input tugas
  const [task, setTask] = useState('')

  // State untuk daftar tugas
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('daylist-tasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  // State untuk filter
  const [filter, setFilter] = useState('All')

  // Simpan tugas ke Local Storage
  useEffect(() => {
    localStorage.setItem('daylist-tasks', JSON.stringify(tasks))
  }, [tasks])

  // Menambahkan tugas
  function addTask(e) {
    e.preventDefault()

    if (task.trim() === '') return

    const newTask = {
      id: Date.now(),
      title: task.trim(),
      completed: false
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  // Mengubah status tugas
  function toggleTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  // Menghapus tugas
  function deleteTask(id) {
    setTasks(tasks.filter((item) => item.id !== id))
  }

  // Menghitung progress
  const completedTasks = tasks.filter(
    (item) => item.completed
  ).length

  const totalTasks = tasks.length

  const progress = totalTasks === 0
    ? 0
    : (completedTasks / totalTasks) * 100

  // Mengatur filter tugas
  const filteredTasks = tasks.filter((item) => {
    if (filter === 'Active') return !item.completed
    if (filter === 'Completed') return item.completed
    return true
  })

  return (
    <main className="page">

      <div className="app-container">

        {/* Header */}
        <header className="header">
          <h2>daylist<span>.</span></h2>
          <p>YOUR DAILY PLANNER</p>
        </header>

        {/* Introduction */}
        <section className="intro">
          <span className="eyebrow">MAKE TODAY COUNT</span>

          <h1>
            Your day,<br />
            <span>your priorities.</span>
          </h1>

          <p>
            A little progress each day adds up to big results.
          </p>
        </section>

        {/* Progress */}
        <section className="progress-section">

          <div className="progress-heading">
            <div>
              <h3>Daily Progress</h3>
              <p>
                {completedTasks} of {totalTasks} tasks completed
              </p>
            </div>

            <strong>{Math.round(progress)}%</strong>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

        </section>

        {/* Input Task */}
        <form className="add-form" onSubmit={addTask}>

          <input
            type="text"
            placeholder="What needs to get done?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button type="submit">
            + Add Task
          </button>

        </form>

        {/* Task List */}
        <section className="task-section">

          <div className="task-heading">
            <h2>My Tasks</h2>
            <span>{totalTasks} tasks</span>
          </div>

          {/* Filter */}
          <div className="filter-buttons">

            {['All', 'Active', 'Completed'].map((item) => (
              <button
                key={item}
                className={filter === item ? 'active' : ''}
                onClick={() => setFilter(item)}
                type="button"
              >
                {item}
              </button>
            ))}

          </div>

          {/* Daftar tugas */}
          <ul className="task-list">

            {filteredTasks.map((item) => (
              <li className="task-item" key={item.id}>

                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleTask(item.id)}
                />

                <span
                  className={item.completed ? 'completed' : ''}
                >
                  {item.title}
                </span>

                <button
                  className="delete-button"
                  onClick={() => deleteTask(item.id)}
                  type="button"
                  aria-label={`Delete ${item.title}`}
                >
                  ×
                </button>

              </li>
            ))}

            {filteredTasks.length === 0 && (
              <li className="empty-state">
                <p>No tasks found.</p>
                <small>Add a new task to get started!</small>
              </li>
            )}

          </ul>

        </section>

        {/* Footer */}
        <footer className="footer">
          <p>Small steps. Great things.</p>
          <span>BUILT WITH REACT ♥</span>
        </footer>

      </div>

    </main>
  )
}

export default App
