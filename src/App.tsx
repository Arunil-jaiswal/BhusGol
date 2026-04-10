import { MainApp } from './components/MainApp'

function App() {
  return (
    <div>
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">🗺️ BhusGol</h1>
          <p className="text-gray-600">Indian State Silhouette Quiz Challenge</p>
        </div>
      </header>

      <main>
        <MainApp />
      </main>
    </div>
  )
}

export default App
