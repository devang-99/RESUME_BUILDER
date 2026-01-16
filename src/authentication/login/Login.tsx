import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"
import Snackbar from '@mui/material/Snackbar';

import {
    Button,
    Typography,

} from "@mui/material";

import {
    signInWithPopup,
} from "firebase/auth";

import { auth, provider } from "../../firebase/Firebase";

export default function Login() {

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

    const handleGoogleLogin = async () => {
        try {
            await signInWithPopup(auth, provider);
      
            showSnackbar("User Logged In Successfully")
            setTimeout(() => navigate("/"),500)

        }
        catch (error) {
      
            showSnackbar("User can't login")
    
        }
    };
    
     return (
    <>
    <div className="DesignLogin">
      <Typography
        sx={{ fontFamily: '"Dancing Script", cursive' }}
        variant="h3"
      >
     Login 
      </Typography>

      <p>Login to see the best resume templates</p>

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2 }}
        onClick={handleGoogleLogin}
      >
        Login with Google
      </Button>

      </div>
        <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleClose}
        message={snackbar.message}
      />

    </>
  );
}

