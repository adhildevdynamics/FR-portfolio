import React from 'react';
import Header from "./components/header";
import Hero from './components/hero';
import About from './components/about';
import Skills from './components/skills.js';
import Experience from './components/experience.js';
import Education from './components/education.js';
import Certifications from './components/certifications.js';
import Contact from './components/contact.js';
import Footer from './components/footer.js';
import Box from '@mui/material/Box';

function App() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.paper' }}>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </Box>
  );
}

export default App;