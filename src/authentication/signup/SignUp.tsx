import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp.css";

import {
  Button,
 
  Typography,

} from "@mui/material";

import {
  signInWithPopup,
} from "firebase/auth";

import { auth, provider, db } from "../../firebase/Firebase";
import { setDoc, doc } from "firebase/firestore";
import Snackbar from '@mui/material/Snackbar';




export default function SignUp() {
  const navigate = useNavigate();
  const [snackbar, setSnackbar] = useState<{
  open: boolean;
  message: string;
}>({
  open: false,
  message: "",
});
   
  const showSnackbar = (
  message: string,
) => {
  setSnackbar({
    open: true,
    message,
  });
};


  const handleClose = (
  event?: React.SyntheticEvent | Event,
  reason?: string
) => {
  if (reason === "clickaway") return;
  setSnackbar({ ...snackbar, open: false });
};

const handleSignin = async () => {
    try {
    
      const result= await signInWithPopup(auth, provider);
      const user =result.user;
     
      showSnackbar("Registration successful");
      navigate("/login");
       if (user) {
        await setDoc(doc(db, "Users", user.uid), {
        uid : user.uid,
        name : user.displayName,
        email : user.email,
        });
      }
    } catch (error) {
      alert("Invalid login");
      showSnackbar("Not able to sign in with google");
    }
  };

 
  return (
    
    <div className="Design">
      <Typography
        sx={{ fontFamily: '"Dancing Script", cursive' }}
        variant="h3"
      >
        Sign Up
      </Typography>

      <p>Sign up to see best resume templates</p>

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2 }}
        onClick={handleSignin}
      >
        Sign up with Google
      </Button>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleClose}
        message={snackbar.message}
      />
    </div>
  )
  }
  