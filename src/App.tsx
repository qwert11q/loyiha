import "./App.css";
import { Register } from "./components/Register";
import { SignIn } from "./components/SignIn";
import {Route, Routes} from "react-router-dom"
import Chat from "./realDb/Chat";
import { Asosiy } from "./components/Asosiy";
export const App = () => {
  return (
    <div>
      <Routes>
    <Route path="/" element={<Asosiy/>} />
    <Route path="/signIn" element={<SignIn/>} />
    <Route path="/register" element={<Register/>} />
    <Route path="/chat" element={<Chat/>} />
      </Routes>
    </div>
  )
}