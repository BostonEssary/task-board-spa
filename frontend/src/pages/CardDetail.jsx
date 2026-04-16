import { useState, useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useCardDetailStore } from '../stores/cardDetailStore'

export default function CardDetail() {
  const { id } = useParams()
  const [streaming, setStreaming] = useState(false)
  const eventSourceRef = useRef(null)

  const addSubtask = useCardDetailStore((s) => s.addSubtask)
  const clearSubtasks = useCardDetailStore((s) => s.clearSubtasks)
  const incrementCounter = useCardDetailStore((s) => s.incrementCounter)
  const subtasks = useCardDetailStore((s) => s.subtasksByCard[id])
  const counter = useCardDetailStore((s) => s.counterByCard[id])

  const { data, isLoading } = useQuery({
    queryKey: ['card', id],
    queryFn: () => fetch(`/api/cards/${id}`).then(r => r.json()),
  })

  const startStream = () => {
    setStreaming(true)
    clearSubtasks(id)
    const es = new EventSource(`/api/ai/stream?card_id=${id}`)
    eventSourceRef.current = es

    es.onmessage = (event) => {
      addSubtask(id, event.data)
    }

    es.addEventListener('done', () => {
      es.close()
      eventSourceRef.current = null
      setStreaming(false)
    })

    es.onerror = () => {
      es.close()
      eventSourceRef.current = null
      setStreaming(false)
    }
  }

  useEffect(() => {
    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close()
      }
    }
  }, [])

  if (isLoading) return <div style={{ padding: '20px' }}>Loading...</div>

  const card = data?.card

  return (
    <div style={{ padding: '20px', maxWidth: '600px', fontFamily: 'system-ui, sans-serif' }}>
      <Link to="/board" style={{
        color: '#6366f1', textDecoration: 'none', marginBottom: '16px', display: 'inline-block'
      }}>
        ← Back to Board
      </Link>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>{card.title}</h1>
      <p style={{ color: '#6b7280', marginBottom: '4px' }}>
        Column: <strong>{card.column}</strong>
      </p>
      <p style={{ marginBottom: '20px' }}>{card.description}</p>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '12px' }}>
        <button
          onClick={startStream}
          disabled={streaming}
          style={{
            padding: '8px 16px',
            backgroundColor: streaming ? '#9ca3af' : '#6366f1',
            color: 'white', border: 'none', borderRadius: '6px',
            cursor: streaming ? 'default' : 'pointer'
          }}
        >
          {streaming ? 'Generating...' : 'AI Generate Subtasks'}
        </button>
        <button
          onClick={() => incrementCounter(id)}
          style={{
            padding: '8px 16px', backgroundColor: '#10b981',
            color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer'
          }}
        >
          Counter: {counter || 0}
        </button>
      </div>

      {subtasks?.length > 0 && (
        <div>
          <h3 style={{ fontWeight: '600', marginBottom: '8px' }}>Generated Subtasks:</h3>
          <ul style={{ listStyle: 'disc', paddingLeft: '20px' }}>
            {subtasks.map((task, i) => (
              <li key={i} style={{ marginBottom: '4px' }}>{task}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
