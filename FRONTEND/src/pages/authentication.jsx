import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AuthContext } from '../contexts/AuthContext';
import { Snackbar } from '@mui/material';

// Updated to the modern Meetify blue we used on the home page
const defaultTheme = createTheme({
    palette: {
        primary: {
            main: '#2563eb', 
        },
    },
    typography: {
        fontFamily: '"Inter", "system-ui", "sans-serif"',
    }
});

export default function Authentication() {

    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [name, setName] = React.useState("");
    const [error, setError] = React.useState("");
    const [message, setMessage] = React.useState("");

    const [formState, setFormState] = React.useState(0);
    const [open, setOpen] = React.useState(false);

    const { handleRegister, handleLogin } = React.useContext(AuthContext);

    let handleAuth = async () => {
        try {
            if (formState === 0) {
                await handleLogin(username, password);
            }
            if (formState === 1) {
                let result = await handleRegister(name, username, password);
                console.log(result);
                setUsername("");
                setMessage(result);
                setOpen(true);
                setError("");
                setFormState(0);
                setPassword("");
            }
        } catch (err) {
            console.log(err);
            let errorMessage = err.response?.data?.message || "An error occurred during authentication.";
            setError(errorMessage);
        }
    }

    return (
        <ThemeProvider theme={defaultTheme}>
            <Grid container component="main" sx={{ height: '100vh' }}>
                <CssBaseline />
                <Grid
                    item
                    xs={false}
                    sm={4}
                    md={7}
                    sx={{
                        // Linked to your global connection background
                        backgroundImage: 'url(/login.png)', 
                        backgroundRepeat: 'no-repeat',
                        backgroundColor: (t) =>
                            t.palette.mode === 'light' ? t.palette.grey[50] : t.palette.grey[900],
                        backgroundSize: 'cover',
                        backgroundPosition: 'left',
                    }}
                />
                <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box
                        sx={{
                            my: 8,
                            mx: { xs: 4, md: 8 }, // Added more breathing room on desktop
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            width: '100%'
                        }}
                    >
                        {/* Added Meetify Branding */}
                        <Avatar sx={{ m: 1, bgcolor: 'primary.main', width: 50, height: 50 }}>
                            <LockOutlinedIcon fontSize="medium" />
                        </Avatar>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a', mt: 1, mb: 1 }}>
                            Meetify
                        </Typography>
                        <Typography variant="body1" sx={{ color: '#475569', mb: 3 }}>
                            {formState === 0 ? "Welcome back! Please enter your details." : "Create an account to get started."}
                        </Typography>

                        {/* Sleeker Toggle Switch */}
                        <Box sx={{ 
                            display: 'flex', 
                            backgroundColor: '#f1f5f9', 
                            borderRadius: '30px', 
                            p: 0.5, 
                            mb: 3, 
                            width: '100%',
                            maxWidth: '300px'
                        }}>
                            <Button 
                                fullWidth
                                disableElevation
                                variant={formState === 0 ? "contained" : "text"} 
                                onClick={() => { 
                                    setFormState(0); 
                                    setError(""); 
                                }}
                                sx={{ 
                                    borderRadius: '30px', 
                                    color: formState === 0 ? 'white' : '#475569',
                                    fontWeight: 600,
                                    textTransform: 'none'
                                }}
                            >
                                Sign In
                            </Button>
                            <Button 
                                fullWidth
                                disableElevation
                                variant={formState === 1 ? "contained" : "text"} 
                                onClick={() => { 
                                    setFormState(1); 
                                    setError(""); 
                                }}
                                sx={{ 
                                    borderRadius: '30px', 
                                    color: formState === 1 ? 'white' : '#475569',
                                    fontWeight: 600,
                                    textTransform: 'none'
                                }}
                            >
                                Sign Up
                            </Button>
                        </Box>

                        <Box component="form" noValidate sx={{ mt: 1, width: '100%' }}>
                            {formState === 1 ? (
                                <TextField
                                    margin="normal"
                                    required
                                    fullWidth
                                    id="name"
                                    label="Full Name"
                                    name="name"
                                    value={name}
                                    autoFocus
                                    onChange={(e) => setName(e.target.value)}
                                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '30px' } }}
                                />
                            ) : <></>}

                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                id="username"
                                label="Username"
                                name="username"
                                value={username}
                                autoFocus={formState === 0}
                                onChange={(e) => setUsername(e.target.value)}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '30px' } }}
                            />
                            
                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                name="password"
                                label="Password"
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                sx={{ '& .MuiOutlinedInput-root': { borderRadius: '30px' } }}
                            />

                            {error && (
                                <Alert severity="error" sx={{ mt: 2, borderRadius: '12px' }}>
                                    {error}
                                </Alert>
                            )}

                            <Button
                                type="button"
                                fullWidth
                                variant="contained"
                                size="large"
                                sx={{ 
                                    mt: 4, 
                                    mb: 2, 
                                    py: 1.5, 
                                    borderRadius: '30px', // Pill shape applied
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    textTransform: 'none',
                                    boxShadow: 'none',
                                    '&:hover': {
                                        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                                    }
                                }}
                                onClick={handleAuth}
                            >
                                {formState === 0 ? "Login" : "Register"}
                            </Button>

                        </Box>
                    </Box>
                </Grid>
            </Grid>

            <Snackbar
                open={open}
                autoHideDuration={4000}
                onClose={() => setOpen(false)} 
                message={message}
            />

        </ThemeProvider>
    );
}