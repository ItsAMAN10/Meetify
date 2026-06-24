import React, { useContext, useState } from 'react';
import withAuth from '../utils/withAuth';
import { useNavigate } from 'react-router-dom';
import "../App.css";
import { Button, TextField, Typography, Box } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import LogoutIcon from '@mui/icons-material/Logout';
import { AuthContext } from '../contexts/AuthContext';

function HomeComponent() {
    let navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState("");

    const { addToUserHistory } = useContext(AuthContext);

    let handleJoinVideoCall = async () => {
        // Prevent empty submissions
        if (!meetingCode.trim()) return; 
        
        await addToUserHistory(meetingCode);
        navigate(`/${meetingCode}`);
    }

    return (
        // Added a subtle background color so the white elements pop out
        <Box sx={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
            
            {/* Top Navigation - Clean white background with a subtle border */}
            <Box sx={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center", 
                padding: "1.2rem 3rem",
                backgroundColor: "white",
                borderBottom: "1px solid #e2e8f0"
            }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#0f172a', fontFamily: 'system-ui' }}>
                        Meetify
                    </Typography>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <Button
                        color="inherit"
                        onClick={() => navigate("/history")}
                        startIcon={<RestoreIcon />}
                        sx={{ color: '#475569', textTransform: 'none', fontWeight: 600 }}
                    >
                        History
                    </Button>

                    <Button
                        color="inherit"
                        onClick={() => {
                            localStorage.removeItem("token");
                            navigate("/auth");
                        }}
                        startIcon={<LogoutIcon />}
                        sx={{ color: '#ef4444', textTransform: 'none', fontWeight: 600 }}
                    >
                        Logout
                    </Button>
                </div>
            </Box>

            {/* Main Content Container */}
            <div className="meetContainer" style={{ height: 'calc(100vh - 80px)' }}>
                <div className="leftPanel" style={{ maxWidth: '650px' }}>
                    <div>
                        {/* New Catchy Headline */}
                        <Typography variant="h2" sx={{ 
                            fontWeight: 700, 
                            color: '#0f172a', 
                            mb: 2, 
                            lineHeight: 1.1,
                            fontSize: { xs: '2.5rem', md: '3.5rem' } 
                        }}>
                            Premium video meetings.<br/>
                            <span style={{ color: '#2563eb' }}>Now free for everyone.</span>
                        </Typography>
                        
                        <Typography variant="body1" sx={{ color: '#475569', fontSize: '1.2rem', mb: 4, lineHeight: 1.6 }}>
                            Connect, collaborate, and celebrate from anywhere with Meetify. Enter a room code to get started.
                        </Typography>

                        {/* Input Area */}
                        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                            <TextField 
                                onChange={e => setMeetingCode(e.target.value)} 
                                id="outlined-basic" 
                                placeholder="Enter Meeting Code" 
                                variant="outlined" 
                                value={meetingCode}
                                sx={{ 
                                    backgroundColor: 'white',
                                    width: '300px',
                                    '& .MuiOutlinedInput-root': { 
                                        borderRadius: '30px', /* Pill shape */
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#2563eb',
                                            borderWidth: '2px',
                                        }
                                    }
                                }}
                            />
                            <Button 
                                onClick={handleJoinVideoCall} 
                                variant='contained'
                                size="large"
                                disabled={!meetingCode.trim()} 
                                sx={{ 
                                    backgroundColor: '#2563eb', 
                                    borderRadius: '30px', /* Pill shape */
                                    padding: '14px 32px',
                                    textTransform: 'none', 
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    boxShadow: 'none',
                                    '&:hover': {
                                        backgroundColor: '#1d4ed8',
                                        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                                    },
                                    '&.Mui-disabled': {
                                        backgroundColor: '#94a3b8',
                                        color: '#f1f5f9'
                                    }
                                }}
                            >
                                Join
                            </Button>
                        </div>
                    </div>
                </div>
                
                <div className="rightPanel">
                    <img src='/logo3.png' alt="Video conferencing illustration" style={{ maxWidth: '100%' }} />
                </div>
            </div>
        </Box>
    )
} 

export default withAuth(HomeComponent);