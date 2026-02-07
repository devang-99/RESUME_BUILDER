import React from 'react'
import "./Dashboard.css"
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { TextField } from '@mui/material';



export default function Dashboard() {

const navigate = useNavigate();

  return (
    <div className="dashboard">
      <div className="navbar">
        <div className="nav-left">
          <div className="logo">Resume Builder</div>
        </div>

        <div className="nav-center">
         <TextField sx={{backgroundColor:"white", width:"800px" , borderRadius:"20px", border:"none"}} id="filled-basic" label="Search Here" variant="filled" />
        </div>

        <div className="nav-right">
          <div className="icon">📋</div>
          <div className="icon" onClick={()=>navigate("/profile")}>👤</div>
          <button className="auth-btn" onClick={()=>navigate("/login")}>Logout</button>
        </div>
      </div>

     
      <div className="content">

        
        <div className="sidebar">
          <div className='user-item'><Link style={{textDecoration:"none"}}  to="/template1">Template 1</Link></div>
          <div className="user-item"><Link style={{textDecoration:"none"}}  to="/template2">Template 2</Link></div>
          <div className="user-item"><Link style={{textDecoration:"none"}}  to="/template3">Template 3</Link></div>
         
          
        </div>

        
        <div className="products">
          <Link to="/template1/real" ><img  className="product-card" src="https://www.myperfectresume.com/wp-content/uploads/2025/08/office-assistant-entry-level-resume-ice-blue-color.svg" alt="" /></Link>
          <Link to="/template2"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3n4_QYc5yvprpVuhXk1ukVdyx_Fo0U2qZTw&s" alt="" /></Link>
          <Link to="template3"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjdiTbgDiV4Hu2yw_OOB0wzqS190x8CWD3vw&s" alt="" /></Link>
          <Link to="/template1"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwm7N7QxVqSHeNyONdm_fq-lO-l8VF_JrG1Q&s" alt="" /></Link>
          <Link to="template3"> <img  className="product-card" src="https://www.resumetemplates.com/wp-content/uploads/2025/02/5531930-professional-and-volunteer-entry-level-and-student-resume-example.pdf.jpeg" alt="" /></Link>
          <Link to="template3"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT20L1uSSWQa5qDWcW1QFfEqMnpw7HgnHvkBw&s" alt="" /></Link>
          <Link to="/template1"> <img  className="product-card" src="https://resumesector.com/wp-content/uploads/2024/10/Modern-Resume-Template-Free-Download-MS-Word-724x1024.jpg" alt="" /></Link>
          <Link to="template3"><img  className="product-card" src="https://cdn-images.zety.com/images/zety/landings/templates/in/og_images/resume-templates-concept-2.png" alt="" /></Link>
          <Link to="template3"><img  className="product-card" src="https://resume.io/cdn-cgi/image/width=380,format=auto/assets/templates/helsinki-4dd16bc5e017b8969055dc9dc02348c331d673da6140a0a8a69eaf2befd7b4ba.jpg" alt="" /></Link>
          <Link to="/template1"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOEJfF5UAPdeabs6fbXXPWF7RsJdvTYQlaw&s" alt="" /></Link>
          <Link to="/template2"><img  className="product-card" src="https://resumesector.com/wp-content/uploads/2024/12/Modern-Resume-728x1024.jpg" alt="" /></Link>
          <Link to="/template1"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi4yN-o-rTNdMLaj6tWaq2eu1TP7wqcFNJqg&s" alt="" /></Link>
          <Link to="/template2"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD750-eQujsfu0mYrhFO2rRLheFNoOEVgsow&s" alt="" /></Link>
          <Link to="/template2"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJOOl5krd2KZjtiT_JFpyYFTLILjyWLV6WIw&s" alt="" /></Link>
          <Link to="/template2"> <img  className="product-card" src="https://www.myperfectresume.com/wp-content/uploads/2025/08/office-assistant-entry-level-resume-ice-blue-color.svg" alt="" /></Link>
          <Link to="/template2"> <img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3n4_QYc5yvprpVuhXk1ukVdyx_Fo0U2qZTw&s" alt="" /></Link>
          <Link to="/template1"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjdiTbgDiV4Hu2yw_OOB0wzqS190x8CWD3vw&s" alt="" /></Link>
          <Link to="/template1"> <img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwm7N7QxVqSHeNyONdm_fq-lO-l8VF_JrG1Q&s" alt="" /></Link>
          <Link to="/template1"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOEJfF5UAPdeabs6fbXXPWF7RsJdvTYQlaw&s" alt="" /></Link>
          <Link to="/template2"><img  className="product-card" src="https://resumesector.com/wp-content/uploads/2024/12/Modern-Resume-728x1024.jpg" alt="" /></Link>
          <Link to="/template1"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi4yN-o-rTNdMLaj6tWaq2eu1TP7wqcFNJqg&s" alt="" /></Link>
          <Link to="/template2"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQD750-eQujsfu0mYrhFO2rRLheFNoOEVgsow&s" alt="" /></Link>
          <Link to="/template2"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJOOl5krd2KZjtiT_JFpyYFTLILjyWLV6WIw&s" alt="" /></Link>
          <Link to="/template2"> <img  className="product-card" src="https://www.myperfectresume.com/wp-content/uploads/2025/08/office-assistant-entry-level-resume-ice-blue-color.svg" alt="" /></Link>
          <Link to="/template2"> <img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3n4_QYc5yvprpVuhXk1ukVdyx_Fo0U2qZTw&s" alt="" /></Link>
          <Link to="/template1"><img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjdiTbgDiV4Hu2yw_OOB0wzqS190x8CWD3vw&s" alt="" /></Link>
          <Link to="/template1"> <img  className="product-card" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwm7N7QxVqSHeNyONdm_fq-lO-l8VF_JrG1Q&s" alt="" /></Link>
         <Link to="template3"><img  className="product-card" src="https://resume.io/cdn-cgi/image/width=380,format=auto/assets/templates/helsinki-4dd16bc5e017b8969055dc9dc02348c331d673da6140a0a8a69eaf2befd7b4ba.jpg" alt="" /></Link>

          
          
          
         
          
         
          
          
          
          
          
          
         
         
          
         
         
        </div>

      </div>
    </div>
  );
}


