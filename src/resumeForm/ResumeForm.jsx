import { Button, TextField, Paper, Typography, Box } from "@mui/material";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { saveResumeData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

export default function ResumeForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    dispatch(saveResumeData(data));
    navigate("/");
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
      <Paper sx={{ width: 800, p: 4 }}>
        <Typography variant="h5" align="center" mb={3}>
          Resume Details
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField fullWidth label="Name" {...register("name")} sx={{ mb: 2 }} />
          <TextField fullWidth label="Email" {...register("email")} sx={{ mb: 2 }} />
          <TextField fullWidth label="Mobile" {...register("mobile")} sx={{ mb: 2 }} />

          <TextField
            fullWidth
            label="Professional Summary"
            multiline
            rows={3}
            {...register("professional_summary")}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Skills"
            multiline
            rows={3}
            {...register("skills")}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Work Experience"
            multiline
            rows={3}
            {...register("work_experience")}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Projects"
            multiline
            rows={3}
            {...register("projects")}
            sx={{ mb: 2 }}
          />

          <TextField fullWidth label="Github" {...register("github")} sx={{ mb: 2 }} />
          <TextField fullWidth label="LinkedIn" {...register("linkedIn")} sx={{ mb: 2 }} />
          <TextField fullWidth label="Portfolio" {...register("portFolio")} sx={{ mb: 2 }} />

          <Button type="submit" variant="contained" fullWidth>
            Save & View Templates
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
