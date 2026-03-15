import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router";
import SayakBotPage from "./pages/sayakBot/SayakBotPage.jsx";
function App() {


  return (
    <>
    <BrowserRouter>
      <Routes>
          <Route index element={<SayakBotPage />} />
      </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App
