import { Avatar, Button, Paper, TextField, Typography, Box } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
// import { useDispatch } from "react-redux";
// import { saveFormData } from "../../redux/formSlice";
// import { useAppSelector } from '../../hooks/hooks';
import { useState } from "react";
// import { RootState } from "../../redux/store";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import "./Template3.css"
import { Link } from "react-router-dom";


const signupSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email"),
    mobile: z.string().min(10, "Mobile number must be of 10 characters"),
    professional_summary: z.string().min(100, "Professional summary at least conatin 100 words"),
    skills: z.string().min(100, "Skills should be explained in  at least conatin 100 words"),
    work_experience: z.string().min(100, "Work experience conatin at least conatin 100 words"),
    projects: z.string().min(100, "Projects at least conatin 100 words"),
    github: z.string().max(20),
    linkedIn: z.string().max(20),
    portFolio: z.string().max(20)


});

export default function Template1() {


    const hiddenFileInput = useRef<HTMLInputElement>(null);


    const handleClick = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void => {

        if (hiddenFileInput.current) {
            hiddenFileInput.current.click();
        }
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const files = event.target.files;

        if (files && files.length > 0) {
            const fileUploaded = files[0];
            console.log('File selected:', fileUploaded.name);
        }
    };
    // const dispatch = useDispatch();
    // const storedData = useAppSelector((state : RootState)  => state.form.formData);

    const [photoURL, setPhotoURL] = useState("");
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(signupSchema),
    });


    const componentRef = useRef<HTMLDivElement>(null);
    const handlePrint = useReactToPrint({
        contentRef: componentRef,
        documentTitle: 'My Resume'
    });


    // const onSubmit = (data: any) => {
    //     dispatch(saveFormData(data));
    // };

    const onSubmit = (data: any) => {
        console.log(data);
    };


    return (
        <>
            <Box ref={componentRef} sx={{
                width: "auto",
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#f4f6f8",
            }}>
                <Paper elevation={4} sx={{
                    width: 820,
                    p: 4,
                    borderRadius: 2,
                }}>
                    <Typography variant="h5" sx={{
                        textAlign: "center",
                        mb: 3,
                        fontWeight: 600,
                    }}>
                        RESUME
                    </Typography>

                    <form onSubmit={handleSubmit(onSubmit)}>
                      
                            <Box display="flex" justifyContent="center" mb={2}>


                                <Avatar
                                    src={photoURL}
                                    sx={{
                                        width: 100,
                                        height: 100,
                                        bgcolor: "#25D366",
                                        fontSize: 40,
                                    }}
                                >
                                </Avatar>
                            </Box>
                            {/* <button style={{zIndex:"2"}} onClick={handleClick}>
                                Upload a File
                            </button>
                            <input
                                type="file"
                                ref={hiddenFileInput}
                                onChange={handleChange}
                                style={{ display: 'none' }}
                            /> */}
                            
                                <TextField
                                    fullWidth
                                    sx={{
                                        mb: 3,
                                    }}
                                    label="Profile Image URL"
                                    variant="outlined"
                                    value={photoURL}
                                    onChange={(e) => setPhotoURL(e.target.value)}
                                    margin="normal"
                                />


                                <TextField
                                    label="Name"
                                    fullWidth
                                    {...register("name")}
                                    error={!!errors.name}
                                    helperText={errors.name?.message}
                                    sx={{
                                        mb: 3,
                                    }}
                                />

                                <TextField
                                    label="Email"
                                    fullWidth
                                    {...register("email")}
                                    error={!!errors.email}
                                    helperText={errors.email?.message}
                                    sx={{
                                        mb: 3,
                                    }}
                                />
                      



                        <TextField
                            label="Phone Number"
                            type="password"
                            fullWidth
                            {...register("mobile")}
                            error={!!errors.mobile}
                            helperText={errors.mobile?.message}
                            sx={{
                                mb: 2,
                            }}
                        />

                        <TextField
                            fullWidth
                            {...register("professional_summary")}
                            error={!!errors.professional_summary}
                            helperText={errors.professional_summary?.message}
                            sx={{
                                mb: 2,
                            }}
                            id="outlined-multiline-static"
                            label="Professional Summary"
                            multiline
                            rows={3}

                        />
                        <TextField
                            fullWidth
                            {...register("skills")}
                            error={!!errors.skills}
                            helperText={errors.skills?.message}
                            sx={{
                                mb: 2,
                            }}
                            id="outlined-multiline-static"
                            label="Skills"
                            multiline
                            rows={3}

                        />
                        <TextField
                            fullWidth
                            {...register("work_experience")}
                            error={!!errors.work_experience}
                            helperText={errors.work_experience?.message}
                            sx={{
                                mb: 2,
                            }}
                            id="outlined-multiline-static"
                            label="Work Experience"
                            multiline
                            rows={3}

                        />
                        <TextField
                            fullWidth
                            {...register("projects")}
                            error={!!errors.projects}
                            helperText={errors.projects?.message}
                            sx={{
                                mb: 2,
                            }}
                            id="outlined-multiline-static"
                            label="Projects"
                            multiline
                            rows={3}

                        />

                        <div style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
                            <TextField
                                required
                                {...register("github")}
                                error={!!errors.github}
                                helperText={errors.github?.message}
                                sx={{
                                    mb: 2,
                                }} id="outlined-basic" label="Github" variant="outlined" />
                            <TextField
                                required
                                {...register("linkedIn")}
                                error={!!errors.linkedIn}
                                helperText={errors.linkedIn?.message}
                                sx={{
                                    mb: 2,
                                }} id="outlined-basic" label="LinkedIn" variant="outlined" />
                            <TextField
                                required
                                {...register("portFolio")}
                                error={!!errors.portFolio}
                                helperText={errors.portFolio?.message}
                                sx={{
                                    mb: 2,
                                }} id="outlined-basic" label="PortFolio" variant="outlined" />
                        </div>
                        <Button
                            onClick={handleSubmit(onSubmit)}
                            type="submit"
                            variant="contained"

                            sx={{
                                mt: 3,
                                py: 1.2,
                                fontWeight: "bold",

                            }}
                        >
                            Done !
                        </Button>

                    </form>
                </Paper>

                <Button
                    onClick={handlePrint}
                    type="submit"
                    variant="contained"

                    sx={{
                        mt: 3,
                        py: 1.2,
                        fontWeight: "bold",

                    }}
                >
                    Click to get resume pdf
                </Button>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px", alignItems: "center" }}>      <Button>      <Link to="/template1">Template1</Link></Button>
                    <Button> <Link to="/template2">Template2</Link></Button></div>

            </Box>

        </>
    );
}
