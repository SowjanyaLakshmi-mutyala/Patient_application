import{BrowserRouter,Route,Routes}from "react-router-dom";
import Home from "./pages/Home";

import Register from "./pages/Register";

import 'bootstrap/dist/css/bootstrap.min.css'
import PageNotFound from "./pages/PageNotFound";
import Navbar from "./component/Navbar";
import Login from "./pages/Login";



function App()
{
  return(
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/"element={<Home/>}/>
      <Route path="/login"element={<Login/>}/>
        <Route path="/register"element={<Register/>}/>
          <Route path="*"element={<PageNotFound/>}/>
         

      </Routes>
      </BrowserRouter>
    </>
  )
}
export default App;