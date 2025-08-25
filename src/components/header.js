

import React, { useState, useEffect } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import { Menu, X } from 'lucide-react';


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <AppBar position="fixed" color={isScrolled ? "default" : "transparent"} elevation={isScrolled ? 4 : 0} sx={{ transition: 'all 0.3s' }}>
      <Toolbar sx={{ maxWidth: '1200px', width: '100%', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 } }}>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold', color: isScrolled ? 'text.primary' : 'white', transition: 'color 0.3s' }}>
          Fazlu Rahman PS
        </Typography>

        {/* Desktop Navigation */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, ml: 2 }}>
          {navItems.map((item) => (
            <Button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              sx={{
                mx: 1,
                color: isScrolled ? 'text.secondary' : 'white',
                fontWeight: 500,
                fontSize: '1rem',
                textTransform: 'none',
                '&:hover': {
                  color: isScrolled ? '#1976d2' : 'white',
                  background: isScrolled ? 'rgba(25, 118, 210, 0.08)' : 'rgba(255,255,255,0.08)',
                  transform: 'scale(1.05)'
                }
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        {/* Mobile menu button */}
        <Box sx={{ display: { xs: 'block', md: 'none' } }}>
          <IconButton
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            sx={{ color: isScrolled ? 'text.primary' : 'white' }}
            size="large"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </IconButton>
        </Box>
      </Toolbar>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="top"
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        PaperProps={{ sx: { bgcolor: 'background.paper', p: 2, borderRadius: 2, boxShadow: 4 } }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {navItems.map((item) => (
            <Button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              sx={{
                justifyContent: 'flex-start',
                color: 'text.primary',
                fontWeight: 500,
                fontSize: '1rem',
                textTransform: 'none',
                px: 2,
                py: 1,
                borderRadius: 1,
                '&:hover': {
                  color: '#1976d2',
                  background: '#e3f2fd'
                }
              }}
              fullWidth
            >
              {item.label}
            </Button>
          ))}
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Header;