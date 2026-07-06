import { useEffect, useMemo, useState } from 'react'
import './UsersTable.css'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

export default function UsersTable() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [sortOrder, setSortOrder] = useState('none') // 'asc' | 'desc' | 'none'
  const [cityFilter, setCityFilter] = useState('all')

  useEffect(() => {
    let ignore = false

    async function fetchUsers() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(API_URL)
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`)
        }
        const data = await res.json()
        if (!ignore) {
          setUsers(data)
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Something went wrong while fetching users.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    fetchUsers()

    return () => {
      ignore = true
    }
  }, [])

  const cities = useMemo(() => {
    const unique = Array.from(new Set(users.map((u) => u.address?.city).filter(Boolean)))
    return unique.sort()
  }, [users])

  const filteredUsers = useMemo(() => {
    let result = [...users]

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      result = result.filter(
        (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      )
    }

    if (cityFilter !== 'all') {
      result = result.filter((u) => u.address?.city === cityFilter)
    }

    if (sortOrder === 'asc') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortOrder === 'desc') {
      result.sort((a, b) => b.name.localeCompare(a.name))
    }

    return result
  }, [users, search, cityFilter, sortOrder])

  const handleRetry = () => {
    setUsers([])
    setLoading(true)
    setError(null)
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`)
        return res.json()
      })
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message || 'Something went wrong while fetching users.'))
      .finally(() => setLoading(false))
  }

  return (
    <main className="users-page">
      <div className="users-card">
        <div className="users-toolbar">
          <div className="users-search">
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" />
              <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="users-select"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
          >
            <option value="all">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          <select
            className="users-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by Name</option>
            <option value="asc">Name: A-Z</option>
            <option value="desc">Name: Z-A</option>
          </select>
        </div>

        {loading && (
          <div className="users-state">
            <div className="spinner" />
            <p>Loading users...</p>
          </div>
        )}

        {!loading && error && (
          <div className="users-state users-state--error">
            <p>Couldn&apos;t load users: {error}</p>
            <button onClick={handleRetry} className="retry-btn">
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="users-table-wrap">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Company Name</th>
                  <th>City</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td data-label="Name">{user.name}</td>
                    <td data-label="Email">{user.email}</td>
                    <td data-label="Company Name">{user.company?.name}</td>
                    <td data-label="City">{user.address?.city}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredUsers.length === 0 && (
              <div className="users-empty">No users match your search or filter.</div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
