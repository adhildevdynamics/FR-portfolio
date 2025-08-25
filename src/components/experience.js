import React from 'react';
import { Building2, Calendar, MapPin, CheckCircle } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';

const Experience = () => {
  const achievements = [
    "Gained practical knowledge in financial analysis, reporting and planning",
    "Developed strong SAP skills as Finance Department Intern",
    "Facilitated the processing of invoices and payments, improving supplier relationships through timely settlements"
  ];

  return (
    <Box id="experience" sx={{ py: 10, bgcolor: 'background.paper' }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" fontWeight="bold" color="primary" mb={2}>
            Professional Experience
          </Typography>
          <Box sx={{ width: 96, height: 6, mx: 'auto', borderRadius: 3, background: 'linear-gradient(90deg, #3b82f6, #059669)' }} />
        </Box>

        <Box sx={{ maxWidth: '900px', mx: 'auto' }}>
          <Box sx={{ position: 'relative', mb: 8 }}>
            {/* Timeline Line */}
            <Box sx={{ position: 'absolute', left: 32, top: 0, bottom: 0, width: 2, bgcolor: 'linear-gradient(180deg, #3b82f6, #059669)', zIndex: 0 }} />

            {/* Experience Card */}
            <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', mb: 8 }}>
              {/* Timeline Dot */}
              <Box sx={{ position: 'absolute', left: 24, width: 16, height: 16, bgcolor: 'linear-gradient(90deg, #3b82f6, #059669)', borderRadius: '50%', border: '4px solid #fff', boxShadow: 3 }} />

              {/* Content Card */}
              <Box sx={{ ml: 7, width: '100%' }}>
                <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Box sx={{ width: 48, height: 48, bgcolor: 'linear-gradient(90deg, #3b82f6, #059669)', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2 }}>
                      <Building2 style={{ color: '#fff' }} size={24} />
                    </Box>
                    <Box>
                      <Typography variant="h6" fontWeight="bold" color="primary">Finance Department Intern</Typography>
                      <Typography variant="subtitle1" color="text.secondary">Apollo Tyres Ltd</Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', mb: 1 }}>
                      <Calendar style={{ marginRight: 4 }} size={16} />
                      <Typography fontWeight={500}>May 2024 - July 2024</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                      <MapPin style={{ marginRight: 4 }} size={16} />
                      <Typography>Kochi, India</Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle1" fontWeight="bold" color="primary" mb={1}>Key Achievements:</Typography>
                    {achievements.map((achievement, index) => (
                      <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
                        <CheckCircle style={{ color: '#059669', marginTop: 4 }} size={16} />
                        <Typography color="text.secondary">{achievement}</Typography>
                      </Box>
                    ))}
                  </Box>

                  <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid #e0e0e0' }}>
                    <Typography variant="subtitle2" fontWeight="bold" color="text.secondary" mb={1}>Technologies & Skills:</Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {["SAP", "Financial Analysis", "Invoice Processing", "Reporting", "MS Excel"].map((skill, index) => (
                        <Chip key={index} label={skill} size="small" sx={{ bgcolor: '#f5f5f5', color: '#333', fontWeight: 500 }} />
                      ))}
                    </Box>
                  </Box>
                </Paper>
              </Box>
            </Box>
          </Box>

          {/* Future Goals */}
          <Box sx={{ mt: 10, textAlign: 'center', p: 4, bgcolor: 'linear-gradient(90deg, #e3f2fd, #e0f7fa)', borderRadius: 3, border: '1px solid #bbdefb' }}>
            <Typography variant="h5" fontWeight="bold" color="primary" mb={2}>Career Objectives</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7, maxWidth: 600, mx: 'auto' }}>
              Seeking opportunities to apply my financial and HR expertise in challenging roles that allow for 
              professional growth and contribute to organizational success. Eager to leverage my analytical skills 
              and academic foundation in dynamic business environments.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Experience;