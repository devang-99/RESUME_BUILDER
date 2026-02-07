import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './authentication/login/Login';
import SignUp from './authentication/signup/SignUp';
import Template1 from './templates/template1/Template1';
import Dashboard from './dashboard/Dashboard';
import Profile from './profile/Profile';
import ProtectedRoute from './routes/protectedRoute';
import Template2 from './templates/template2/Template2';
import Template3 from './templates/template3/Template3';
import { Provider } from "react-redux";
// import { PersistGate } from "redux-persist/integration/react";
import { store } from "./redux/store";
// import { persistor } from "./redux/store";
import RealTemplate1 from './templates/realTemplates/RealTemplate1';
import ResumeForm from './resumeForm/ResumeForm';

function App() {
  return (
 <div className="App">
   <Provider store={store}>
        <BrowserRouter>
        <Routes>
           <Route path="/profile" element={<Profile/>}/>
      
          <Route path="/" element={ <ProtectedRoute>
            <Dashboard/>
            </ProtectedRoute>}/>

               <Route path="/template1/real" element={ <ProtectedRoute>
            <RealTemplate1/>
            </ProtectedRoute>}/>

               <Route path="/template1" element={ <ProtectedRoute>
            <Template1/>
            </ProtectedRoute>}/>

               <Route path="/template2" element={ <ProtectedRoute>
            <Template2/>
            </ProtectedRoute>}/>

               <Route path="/template3" element={ <ProtectedRoute>
            <Template3/>
            </ProtectedRoute>}/>
            <Route path="/create-resume" element={<ResumeForm />} />

          {/* <Route path="/template1" element={<Template1/>}/> */}
          {/* <Route path="/template2" element={<Template1/>}/> */}
          {/* <Route path="/template3" element={<Template1/>}/> */}
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<SignUp />} />
        </Routes>
      </BrowserRouter>
      </Provider>
   </div>   
  );
}

export default App;
