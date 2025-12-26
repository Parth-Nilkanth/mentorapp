import Signup from "/src/Component2/Signup";
import Homemain from "./Homemain";
import "bootstrap/dist/css/bootstrap.min.css";
import "/src/App.css";
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Login from "./Component2/Login";
import MainPage from "./Component2/MainPage";
import MLogin from "./Component2/MLogin";
import MSignup from "./Component2/MSignup";
import MPage from "./Component2/MPage";
import MentorRecommendations from "./Component2/MentorRecommendations";
import MentorInput from "./Component2/MentorInput";
import Temp from "./Component2/temp";
import ExploreMore from "./Component2/ExploreMore";
import RequestMentorPage from "./Component2/RequestMentorPage";
import MeetingScheduler from "./Component/MeetingScheduler";
;
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Homemain/>
    },
    {
      path : "/login",
      element : <Login/>
    }
    ,
    {
      path:"/mlogin",
      element :<MLogin/>
    }
    ,
    {
      path : "msignup",
      element : <MSignup/>
    }
    ,
    {
      path : "/signup",
      element : <Signup/>
    }
    ,
    {
      path: "/main",
      element : <MainPage/>
    }
    ,
    {
      path: "/mentor-recommendations", // New route
      element: <MentorRecommendations />,
    },
    {
      path:"/main2",
      element : <MainPage/>
    }
    
    ,
    // temporarily added fo testing
    {
      path:"/mentorpage",
      element : <MPage/>
    }
    ,
    {
      path:"/request-mentor",
      element : <RequestMentorPage/>
    }
    ,
    {
      path: "/m-input", // Input page
      element: <MentorInput />,
    },

    {
      path : "/meet-schedule" ,
      element : <MeetingScheduler/>,
    } ,
    {
      path:"/ExploreMore",
      element:<ExploreMore/>
    }
  ])
  return (
    <>
    
    <RouterProvider router = {router} />
    </>
  );
}

export default App;
