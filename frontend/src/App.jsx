import { useEffect, useMemo, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || '/api'

export default function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos]
  )

  async function fetchHealth() {
    try {
      const res = await fetch(`${API_BASE}/health`)
      const data = await res.json()
      setHealth(data)
    } catch (e) {
      setHealth({ ok: false })
    }
  }

  async function fetchTodos() {
    const res = await fetch(`${API_BASE}/todos`)
    const data = await res.json()
    setTodos(data)
  }

  useEffect(() => {
    fetchHealth()
    fetchTodos()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const value = title.trim()
    if (!value) return

    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: value }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Failed to create todo')
      }

      setTitle('')
      await fetchTodos()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function toggleTodo(id) {
    await fetch(`${API_BASE}/todos/${id}/toggle`, {
      method: 'PATCH',
    })
    await fetchTodos()
  }

  async function deleteTodo(id) {
    await fetch(`${API_BASE}/todos/${id}`, {
      method: 'DELETE',
    })
    await fetchTodos()
  }

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="badge">DigitalOcean Lab</p>
          <h1>Full-Stack приложение на Docker + Nginx + PostgreSQL</h1>
          <p className="subtitle">
            Frontend, Backend API и база данных работают в отдельных контейнерах.
            Всё открывается через один IP на порту 80.
          </p>
        </div>

        <div className="status-card">
          <h2>Состояние API</h2>
          <p className={health?.ok ? 'good' : 'bad'}>
            {health?.ok ? 'Backend и PostgreSQL доступны' : 'Проверка ещё не прошла'}
          </p>
          <small>
            {health?.time ? `Серверное время: ${new Date(health.time).toLocaleString()}` : 'Обновляется автоматически'}
          </small>
        </div>
      </section>

      <section className="panel">
        <form className="form" onSubmit={handleSubmit}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Добавь задачу"
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Добавляю...' : 'Добавить'}
          </button>
        </form>

        {error ? <p className="error">{error}</p> : null}

        <div className="summary">
          <span>Всего: {todos.length}</span>
          <span>Выполнено: {completedCount}</span>
        </div>

        <div className="list">
          {todos.length === 0 ? (
            <p className="empty">Список пока пуст. Добавь первую задачу.</p>
          ) : (
            todos.map((todo) => (
              <article key={todo.id} className={`todo ${todo.completed ? 'done' : ''}`}>
                <div>
                  <h3>{todo.title}</h3>
                  <small>#{todo.id}</small>
                </div>

                <div className="actions">
                  <button type="button" onClick={() => toggleTodo(todo.id)}>
                    {todo.completed ? 'Вернуть' : 'Готово'}
                  </button>
                  <button type="button" className="danger" onClick={() => deleteTodo(todo.id)}>
                    Удалить
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  )
}
