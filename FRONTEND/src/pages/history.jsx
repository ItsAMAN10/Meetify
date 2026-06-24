import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import HomeIcon from '@mui/icons-material/Home';
import { IconButton, Grid, Container, Snackbar, Alert } from '@mui/material';
import EventIcon from '@mui/icons-material/Event';

export default function History() {
    const { getHistoryOfUser } = useContext(AuthContext);
    const [meetings, setMeetings] = useState([]);
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "error" });
    const routeTo = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await getHistoryOfUser();
                setMeetings(history);
            } catch (error) {
                // Implemented Snackbar error handling
                setSnackbar({
                    open: true,
                    message: "Failed to fetch meeting history. Please try again.",
                    severity: "error"
                });
            }
        }

        fetchHistory();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    let formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, "0");
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    }

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    return (
        <Box sx={{ minHeight: '100vh', backgroundColor: '#F8F9FA', py: 4 }}>
            <Container maxWidth="md">
                {/* Header Section */}
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                    <IconButton 
                        onClick={() => routeTo("/home")} 
                        sx={{ 
                            backgroundColor: '#e8eaed', 
                            color: '#5f6368', 
                            mr: 2,
                            '&:hover': { backgroundColor: '#dadce0' }
                        }}
                    >
                        <HomeIcon />
                    </IconButton>
                    <Typography variant="h4" sx={{ color: '#202124', fontWeight: 500, fontFamily: 'system-ui' }}>
                        Meeting History
                    </Typography>
                </Box>

                {/* Grid Layout for History Cards */}
                <Grid container spacing={3}>
                    {meetings.length !== 0 ? (
                        meetings.map((e, i) => (
                            // Removed the empty fragment and moved the key to the root element (Grid item)
                            <Grid item xs={12} sm={6} md={4} key={i}>
                                <Card 
                                    elevation={0} 
                                    sx={{ 
                                        border: '1px solid #dadce0', 
                                        borderRadius: '8px',
                                        transition: 'box-shadow 0.2s',
                                        '&:hover': {
                                            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                        }
                                    }}
                                >
                                    <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                        <Typography sx={{ fontSize: 16, fontWeight: 500, color: '#202124' }}>
                                            Code: {e.meetingCode}
                                        </Typography>
                                        
                                        <Box sx={{ display: 'flex', alignItems: 'center', color: '#5f6368' }}>
                                            <EventIcon sx={{ fontSize: 18, mr: 1 }} />
                                            <Typography sx={{ fontSize: 14 }}>
                                                {formatDate(e.date)}
                                            </Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))
                    ) : (
                        // Empty State Styling
                        <Box sx={{ width: '100%', textAlign: 'center', mt: 8 }}>
                            <Typography variant="h6" color="text.secondary">
                                No past meetings found.
                            </Typography>
                        </Box>
                    )}
                </Grid>
            </Container>

            {/* Error Snackbar */}
            <Snackbar 
                open={snackbar.open} 
                autoHideDuration={6000} 
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}