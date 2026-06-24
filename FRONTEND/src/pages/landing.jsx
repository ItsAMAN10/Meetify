import React from 'react';
import "../App.css"
import { Link, useNavigate } from 'react-router-dom'

export default function Landing() {
    const router = useNavigate();

    return(
        <div className='landingPageContainer' style={{ backgroundImage: `url('/global-connection-bg.png')` }}>
            <nav>
                <div className='navHeader'>
                    {/* Added the exact text pairing from the target image */}
                    <h2 style={{ color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {/* Optional: You can put an <img> here later for the actual logo icon */}
                        <span style={{ fontWeight: 800 }}>Meetify</span> 
                        <span style={{ fontWeight: 400 }}>Video Call</span>
                    </h2>
                </div>
                <div className='navlist'>
                    <p style={{ cursor: 'pointer', color: '#334155' }} onClick={() => {
                        router("/ajbd1")
                    }}>Join as Guest</p>
                    
                    <p style={{ cursor: 'pointer', color: '#334155' }} onClick={() => {
                        router("/auth")
                    }}>Register</p>
                    
                    <div onClick={() => {
                        router("/auth")
                    }} role='button' style={{
                        backgroundColor: '#2563eb',
                        color: 'white',
                        padding: '8px 24px',
                        borderRadius: '24px', /* Changed to Pill Shape */
                        fontWeight: 500,
                        transition: 'background 0.2s',
                        cursor: 'pointer'
                    }}>
                        <p style={{ margin: 0 }}>Login</p>
                    </div>
                </div>
            </nav>

            <div className="landingMainContainer">
                <div style={{ paddingLeft: '2rem' }}>
                    {/* Updated Header styling to match the bold/layout */}
                    <h1 style={{ fontWeight: 700, fontSize: '4rem', lineHeight: 1.1, color: '#0f172a', margin: 0 }}>
                        <span style={{ color: "#2563eb" }}>Connect</span> with your<br/>loved ones
                    </h1>
                    
                    {/* Updated Tagline with bold text */}
                    <p style={{ color: '#334155', fontSize: '1.2rem', marginTop: '1.5rem', maxWidth: '400px', lineHeight: 1.5 }}>
                        Cover the distance with <strong>Meetify</strong>.
                    </p>
                    
                    {/* Updated Get Started button with Pill Shape and Arrow */}
                    <div role='button' style={{
                        marginTop: '2rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#2563eb',
                        padding: '14px 32px',
                        borderRadius: '30px', /* Changed to Pill Shape */
                        transition: 'background 0.2s'
                    }}>
                        <Link to={"/auth"} style={{ color: 'white', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            Get Started 
                            <span style={{ fontSize: '1.2rem' }}>›</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}