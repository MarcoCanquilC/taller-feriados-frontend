import { Route, Routes } from 'react-router-dom'
import NavigationBar from './components/NavigationBar.jsx'
import HomeContainer from './containers/HomeContainer.jsx'
import ImplementationContainer from './containers/ImplementationContainer.jsx'

function App() {
  return (
    <>
      <NavigationBar />

      <main className="container py-4">
        <Routes>
          <Route path="/" element={<HomeContainer />} />
          <Route path="/implementacion" element={<ImplementationContainer />} />
        </Routes>
      </main>
    </>
  )
}

export default App
