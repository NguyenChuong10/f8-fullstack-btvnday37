
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
import UpdateAvatar from './pages/EditAvatar'
import UseRef from './pages/UseRef'
import FocusInput from './pages/focusinput/FocusInput'
import JustFocusInput from './pages/focusinput/JustFocusInput'
import ReactMemo from './pages/ReactMemo'
import Header from './components/navigator'
import Textinput from './components/TextInput'
import Newtextinput from './components/NewTextInput'
function App() {
  return (
    <Router basename={import.meta.env.PROD ? "/f8-fullstack-day37/" : "/"} >
      <Header />
      <Routes >
        <Route path='/' element={<UpdateAvatar />}></Route>
        <Route path='/UseRef' element={<UseRef />}></Route>
        <Route path='/FocusInput' element={<FocusInput />}></Route>
        <Route path='/JustFocusInput' element={<JustFocusInput />}></Route>
        <Route path='/ReactMemo' element={<ReactMemo />}></Route>
        <Route path='/Textinput' element={<Textinput />}></Route>
        <Route path="/Newtextinput" element={<Newtextinput />}></Route>
        {/* //capnhat du lieu router */}
      </Routes>
    </Router>
  )
}

export default App;
