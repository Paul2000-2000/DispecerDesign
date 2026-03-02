
import './App.css'
import './styles/home.css'
import './styles/dashboard.css'
import './styles/colors.css'
import './styles/table.css'
import './styles/up.css'
import './styles/form.css'


import { BrowserRouter , Routes , Route } from 'react-router-dom'

import HomePage from './pages/Home/HomePage/HomePage'
import RepairsPage from './pages/Home//RepairsPage/RepairsPage'
import AddMechanicPage from './pages/Home/RepairsPage/AddMechanicPage/AddMechanicPage'
import EditMechanicPage from './pages/Home/RepairsPage/EditMechanicPage/EditMechanicPage'
import DriversPage from './pages/Home//DriversPage/DriversPage'
import AddDriverPage from './pages/Home/DriversPage/AddDriverPage/AddDriverPage'
import EditDriverPage from './pages/Home/DriversPage/EditDriverPage/EditDriverPage'
import TrucksPage from './pages/Home//TrucksPage/TrucksPage'
import AddTruckPage from './pages/Home/TrucksPage/AddTruckPage/AddTruckPage'
import InventoryPage from './pages/Home//InventoryPage/InventoryPage'
import MainPage from './pages/Dashboard/MainPage/MainPage'
import CalendarPage from './pages/Dashboard/CalendarPage/CalendarPage'
import TeamPage from './pages/Dashboard/TeamPage/TeamPage'
import TripsPage from './pages/Dashboard/TripsPage/TripsPage'
import RepairPage from './pages/Dashboard/RepairsPage/RepairPage'

function App() {
  

  return (
   <BrowserRouter>

      <Routes>

        <Route path='/' element={<HomePage/>}/>
        <Route path='/repairs' element={<RepairsPage/>}/>
            <Route path='/addMechanicPage' element={<AddMechanicPage/>}/>
            <Route path='/editMechanicPage/:id' element={<EditMechanicPage/>}/>
        <Route path='/drivers' element={<DriversPage/>}/>
            <Route path='/addDriverPage' element={<AddDriverPage/>}/>
            <Route path='/editDriverPage/:id' element={<EditDriverPage/>}/>
        <Route path='/trucks' element={<TrucksPage/>}/>
            <Route path='/addTruckPage' element={<AddTruckPage/>}/>
        <Route path='/inventory' element={<InventoryPage/>}/>

        
        <Route path='/dashboard' element={<MainPage/>}/>
        <Route path='/calendar' element={<CalendarPage/>}/>
        <Route path='/team' element={<TeamPage/>}/>
        <Route path='/trips' element={<TripsPage/>}/>
        <Route path='/repairDash' element={<RepairPage/>}/>

      </Routes>
      
   </BrowserRouter>
  )
}

export default App
