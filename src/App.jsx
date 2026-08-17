import Card from './Card.jsx'
import './App.css'

// App owns the list of titles and passes a different one down to
// each Card via props. Each Card manages its own liked/unliked
// state independently — liking one doesn't affect the others.
const cardTitles = [
  'React Basics',
  'useState Hook',
  'Props vs State',
  'Component Reuse',
]

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Like Cards</h1>
        <p>Each card gets its title via props and manages its own like state.</p>
      </header>

      <main className="card-grid">
        {cardTitles.map((title) => (
          <Card key={title} title={title} />
        ))}
      </main>
    </div>
  )
}

export default App
