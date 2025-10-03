import { Header } from '@/components'
import { SwitchPeriod } from './components/UI/SwitchPeriod/SwitchPeriod'
import { Operations } from '@/components'
import { AddButton } from './components/UI/AddButton/AddButton'

function App() {
  return (
    <>
      <div className="wrapper">
        <div className="main">
          <Header/>
          <SwitchPeriod/>
          <Operations/>
          <AddButton/>
        </div>
      </div>
    </>
  )
}

export default App
