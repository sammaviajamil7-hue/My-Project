import './index.css'
import Header from './components/Header.jsx'
import Facelook from './components/Facelook.jsx'
import Whychooseus from './components/Whychooseus.jsx'
import Ourcommitment from './components/Ourcommitment.jsx'
import Takeoff from './components/Takeoff.jsx'
const App = () => {
  return (
    <div className="bg-black">
      <Header/>
      <Facelook/>
      <Whychooseus/>
      <Ourcommitment/>
      <Takeoff/>
    </div>
  )
}

export default App