import Maincover from "../Component/Maincover";
import Navbar from "../Component/NavBar";
function MainPage() {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  // Sample mentor data
  
  return (
   <>
  <Navbar></Navbar>
  <Maincover></Maincover>
   </> 
  );
}

export default MainPage;
