
import React from 'react';
import { Heart, Linkedin, Mail, Phone } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box component="footer" sx={{ bgcolor: 'grey.900', borderTop: '1px solid #23272a', pt: 8, pb: 4 }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 } }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 6, mb: 6 }}>
          {/* Brand Section */}
          <Box sx={{ flex: 2 }}>
            <Typography variant="h5" fontWeight="bold" color="white" mb={2}>Fazlu Rahman PS</Typography>
            <Typography color="grey.400" mb={3} maxWidth={400}>
              MBA in Finance & HRM professional passionate about driving business success through financial expertise and strategic human resource management.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button onClick={() => window.open('mailto:fazlurahman2002@gmail.com')} sx={{ p: 1.5, bgcolor: 'grey.800', color: 'grey.300', borderRadius: 2, minWidth: 0, '&:hover': { bgcolor: 'primary.main', color: 'white', transform: 'scale(1.1)' } }}>
                <Mail size={20} />
              </Button>
              <Button onClick={() => window.open('tel:+919207369704')} sx={{ p: 1.5, bgcolor: 'grey.800', color: 'grey.300', borderRadius: 2, minWidth: 0, '&:hover': { bgcolor: 'success.main', color: 'white', transform: 'scale(1.1)' } }}>
                <Phone size={20} />
              </Button>
              <Button onClick={() => window.open('http://linkedin.com/in/fazlurahmanps', '_blank')} sx={{ p: 1.5, bgcolor: 'grey.800', color: 'grey.300', borderRadius: 2, minWidth: 0, '&:hover': { bgcolor: 'primary.dark', color: 'white', transform: 'scale(1.1)' } }}>
                <Linkedin size={20} />
              </Button>
            </Box>
          </Box>

          {/* Quick Links */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1" fontWeight="bold" color="white" mb={2}>Quick Links</Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {quickLinks.map((link, index) => (
                <Box component="li" key={index} sx={{ mb: 1 }}>
                  <Button onClick={() => scrollToSection(link.href)} sx={{ color: 'grey.400', textTransform: 'none', fontWeight: 500, '&:hover': { color: 'white' } }}>
                    {link.name}
                  </Button>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Contact Info */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1" fontWeight="bold" color="white" mb={2}>Contact Info</Typography>
            <Box sx={{ color: 'grey.400', fontSize: 14 }}>
              <Typography mb={1}><span style={{ color: '#e0e0e0', fontWeight: 500 }}>Location:</span> Kottayam, Kerala, India</Typography>
              <Typography mb={1}><span style={{ color: '#e0e0e0', fontWeight: 500 }}>Email:</span> fazlurahman2002@gmail.com</Typography>
              <Typography mb={1}><span style={{ color: '#e0e0e0', fontWeight: 500 }}>Phone:</span> +91 9207369704</Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ bgcolor: 'grey.800', my: 4 }} />

        {/* Bottom Bar */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', py: 2 }}>
          <Typography color="grey.400" fontSize={14} mb={{ xs: 2, md: 0 }}>
            © {currentYear} Fazlu Rahman PS. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', color: 'grey.400', fontSize: 14 }}>
            <span>Made with</span>
            <Heart style={{ color: '#ef5350', margin: '0 8px' }} size={16} />
            <span>for professional excellence</span>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;