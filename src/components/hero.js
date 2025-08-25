import React from 'react';
import { ChevronDown, Download, Mail, Phone, Linkedin, MapPin } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box id="home" sx={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Background Gradient */}
      <Box sx={{ position: 'absolute', inset: 0, zIndex: 0, background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #334155 100%)' }} />

      {/* Animated Background Pattern */}
      <Box sx={{ position: 'absolute', inset: 0, opacity: 0.1, zIndex: 1 }}>
        <Box sx={{ position: 'absolute', top: 80, left: 80, width: 288, height: 288, bgcolor: '#60a5fa', borderRadius: '50%', filter: 'blur(40px)', animation: 'pulse 2s infinite' }} />
        <Box sx={{ position: 'absolute', top: 160, right: 80, width: 288, height: 288, bgcolor: '#34d399', borderRadius: '50%', filter: 'blur(40px)', animation: 'pulse 2s infinite 1s' }} />
        <Box sx={{ position: 'absolute', bottom: 80, left: '50%', width: 288, height: 288, bgcolor: '#a78bfa', borderRadius: '50%', filter: 'blur(40px)', animation: 'pulse 2s infinite 2s', transform: 'translateX(-50%)' }} />
      </Box>

      <Box sx={{ position: 'relative', zIndex: 2, maxWidth: '1200px', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 }, height: '100vh', display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: '100%' }}>
          <Box sx={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {/* Name and Title */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="h2" fontWeight="bold" color="white" sx={{ fontSize: { xs: 36, md: 56, lg: 72 }, lineHeight: 1.1 }}>
                Fazlu Rahman PS
              </Typography>
              <Box sx={{ display: 'inline-block', px: 6, py: 2, background: 'linear-gradient(90deg, #3b82f6, #059669)', color: 'white', fontWeight: 600, borderRadius: 999, fontSize: { xs: 18, md: 22 }, boxShadow: 3, mt: 2 }}>
                MBA in Finance & Human Resources
              </Box>
            </Box>

            {/* Contact Info */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 4, color: 'white', opacity: 0.9, mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <MapPin size={18} />
                <span>Kottayam, Kerala</span>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone size={18} />
                <span>+91 9207369704</span>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Mail size={18} />
                <span>fazlurahman2002@gmail.com</span>
              </Box>
            </Box>

            {/* Description */}
            <Typography sx={{ maxWidth: 700, mx: 'auto', fontSize: { xs: 18, md: 22 }, color: 'white', opacity: 0.8, lineHeight: 1.7, mb: 2 }}>
              Dynamic and versatile professional with expertise in financial analysis, reporting, and planning. Experienced in SAP and MS Office with a passion for continuous learning and growth.
            </Typography>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, justifyContent: 'center', alignItems: 'center', mb: 2 }}>
              <Button
                onClick={() => window.open('mailto:fazlurahman2002@gmail.com')}
                variant="contained"
                sx={{ px: 6, py: 2, background: 'linear-gradient(90deg, #3b82f6, #2563eb)', color: 'white', fontWeight: 600, borderRadius: 999, boxShadow: 3, textTransform: 'none', fontSize: 18, display: 'flex', alignItems: 'center', gap: 1, '&:hover': { background: 'linear-gradient(90deg, #2563eb, #1e40af)' } }}
              >
                <Mail size={20} />
                Get In Touch
                <ChevronDown style={{ transform: 'rotate(-90deg)' }} size={16} />
              </Button>
              <Button
                onClick={() => window.open('http://linkedin.com/in/fazlurahmanps', '_blank')}
                variant="outlined"
                sx={{ px: 6, py: 2, color: 'white', borderColor: 'white', fontWeight: 600, borderRadius: 999, boxShadow: 3, textTransform: 'none', fontSize: 18, display: 'flex', alignItems: 'center', gap: 1, '&:hover': { bgcolor: 'white', color: '#0f172a', borderColor: 'white' } }}
              >
                <Linkedin size={20} />
                LinkedIn Profile
                <ChevronDown style={{ transform: 'rotate(-90deg)' }} size={16} />
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Scroll Indicator */}
      <Button
        onClick={scrollToAbout}
        sx={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', color: 'white', opacity: 0.7, zIndex: 3, minWidth: 0, bgcolor: 'transparent', '&:hover': { opacity: 1 } }}
      >
        <ChevronDown size={32} />
      </Button>
    </Box>
  );
};

export default Hero;