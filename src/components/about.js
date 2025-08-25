
import React from 'react';
import { Award, Target, Users, TrendingUp } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';

const About = () => {
  const highlights = [
    {
      icon: <Award className="text-blue-600" size={24} />,
      title: "Academic Excellence",
      description: "MBA in Finance & HRM with strong academic foundation"
    },
    {
      icon: <TrendingUp className="text-emerald-600" size={24} />,
      title: "Financial Analysis",
      description: "Expertise in financial reporting, planning and SAP systems"
    },
    {
      icon: <Users className="text-purple-600" size={24} />,
      title: "HR Operations",
      description: "Skilled in talent acquisition, onboarding and compliance"
    },
    {
      icon: <Target className="text-orange-600" size={24} />,
      title: "Problem Solving",
      description: "Analytical thinking with strong leadership coordination"
    }
  ];

  return (
    <Box id="about" sx={{ py: 10, bgcolor: 'background.default' }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" fontWeight="bold" color="text.primary" mb={2}>
            About Me
          </Typography>
          <Box sx={{ width: 96, height: 6, mx: 'auto', borderRadius: 3, background: 'linear-gradient(90deg, #3b82f6, #059669)' }} />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: 6, alignItems: 'center' }}>
          {/* Left Column - Description */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="body1" color="text.secondary" fontSize={22} mb={2}>
              I am a <Box component="span" fontWeight="bold" color="text.primary">dynamic and versatile professional</Box> with
              an MBA in Finance and Human Resources and a background in B.Com (Office Management & Secretarial Practice).
            </Typography>
            <Typography variant="body1" color="text.secondary" fontSize={18} mb={2}>
              My experience spans <Box component="span" fontWeight="bold" color="#3b82f6">financial analysis, reporting, and planning</Box>,
              with hands-on expertise in SAP and MS Office. I'm passionate about continuous learning and eager to apply
              my financial and HR expertise in challenging professional environments.
            </Typography>
            <Typography variant="body1" color="text.secondary" fontSize={18} mb={2}>
              During my internship at <Box component="span" fontWeight="bold" color="#059669">Apollo Tyres Ltd</Box>,
              I gained practical knowledge in financial operations and developed strong analytical skills that complement
              my academic foundation.
            </Typography>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 3 }}>
              <Chip label="Financial Analysis" sx={{ bgcolor: '#e3f2fd', color: '#1976d2', fontWeight: 500, fontSize: 14 }} />
              <Chip label="HR Operations" sx={{ bgcolor: '#e0f7fa', color: '#009688', fontWeight: 500, fontSize: 14 }} />
              <Chip label="SAP Systems" sx={{ bgcolor: '#ede7f6', color: '#6a1b9a', fontWeight: 500, fontSize: 14 }} />
              <Chip label="Team Leadership" sx={{ bgcolor: '#fff3e0', color: '#f57c00', fontWeight: 500, fontSize: 14 }} />
            </Box>
          </Box>

          {/* Right Column - Highlights */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {highlights.map((highlight, index) => (
              <Paper key={index} elevation={3} sx={{ p: 3, borderRadius: 3, transition: '0.3s', '&:hover': { boxShadow: 8, borderColor: '#1976d2', transform: 'scale(1.02)' } }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Box sx={{ p: 1.5, bgcolor: '#f5f5f5', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2 }}>
                    {highlight.icon}
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight="bold" color="text.primary" mb={1}>
                      {highlight.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {highlight.description}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default About;