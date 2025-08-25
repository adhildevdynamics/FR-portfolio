import React from 'react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';

const Education = () => {
  const educationData = [
    {
      degree: "Master of Business Administration",
      field: "Finance & Human Resource Management",
      institution: "Musaliar Institute of Management",
      location: "Pathanamthitta, Kerala, India",
      duration: "2023-2025",
      type: "current",
      highlights: [
        "Specialization in Finance and HRM",
        "Advanced coursework in Financial Analysis",
        "Leadership and Management Training",
        "Strategic Human Resource Development"
      ]
    },
    {
      degree: "Bachelor of Commerce",
      field: "Office Management & Secretarial Practice",
      institution: "St George's College",
      location: "Aruvithura, Kottayam",
      duration: "2020-2023",
      type: "completed",
      highlights: [
        "Office Administration and Management",
        "Secretarial Practice and Documentation",
        "Business Communication Skills",
        "Computer Applications in Business"
      ]
    }
  ];

  return (
    <Box id="education" sx={{ py: 10, bgcolor: 'background.paper' }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" fontWeight="bold" color="primary" mb={2}>
            Education
          </Typography>
          <Box sx={{ width: 96, height: 6, mx: 'auto', borderRadius: 3, background: 'linear-gradient(90deg, #3b82f6, #059669)' }} />
          <Typography variant="h6" color="text.secondary" mt={3} maxWidth={600} mx="auto">
            Strong academic foundation in business, finance, and human resources management
          </Typography>
        </Box>

        <Box sx={{ maxWidth: '900px', mx: 'auto', mb: 8 }}>
          {educationData.map((edu, index) => (
            <Box key={index} sx={{ position: 'relative', mb: 6 }}>
              {/* Timeline connector for non-first items */}
              {index > 0 && (
                <Box sx={{ position: 'absolute', top: 0, left: 32, width: 2, height: 48, bgcolor: 'grey.300', zIndex: 0 }} />
              )}
              {/* Timeline dot */}
              <Box sx={{ position: 'absolute', left: 24, width: 16, height: 16, bgcolor: 'linear-gradient(90deg, #3b82f6, #059669)', borderRadius: '50%', border: '4px solid #fff', boxShadow: 3, zIndex: 1 }} />

              <Box sx={{ ml: 7 }}>
                <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Box sx={{ p: 1.5, bgcolor: 'linear-gradient(90deg, #3b82f6, #059669)', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <GraduationCap style={{ color: '#fff' }} size={24} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" fontWeight="bold" color="primary" mb={1}>{edu.degree}</Typography>
                      <Typography variant="subtitle1" color="#1976d2" fontWeight="bold">{edu.field}</Typography>
                      {edu.type === 'current' && (
                        <Chip label="Currently Pursuing" color="success" size="small" sx={{ mt: 1, bgcolor: '#059669', color: 'white' }} />
                      )}
                    </Box>
                  </Box>
                  <Box sx={{ mb: 2, color: 'text.secondary' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Award style={{ color: '#90a4ae', marginRight: 4 }} size={16} />
                      <Typography fontWeight={500}>{edu.institution}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <MapPin style={{ color: '#90a4ae', marginRight: 4 }} size={16} />
                      <Typography>{edu.location}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Calendar style={{ color: '#90a4ae', marginRight: 4 }} size={16} />
                      <Typography>{edu.duration}</Typography>
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold" color="primary" mb={1}>Key Areas of Study:</Typography>
                    <Box component="ul" sx={{ pl: 2 }}>
                      {edu.highlights.map((highlight, idx) => (
                        <Box component="li" key={idx} sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', mb: 1 }}>
                          <Box sx={{ width: 8, height: 8, bgcolor: 'linear-gradient(90deg, #3b82f6, #059669)', borderRadius: '50%', mr: 2 }} />
                          <Typography>{highlight}</Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Paper>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Academic Philosophy */}
        <Box sx={{ mt: 10, textAlign: 'center', maxWidth: '700px', mx: 'auto' }}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Typography variant="h5" fontWeight="bold" color="primary" mb={2}>Academic Philosophy</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
              My educational journey reflects a commitment to continuous learning and professional development. 
              The combination of theoretical knowledge from my MBA program and practical insights from my B.Com 
              background provides me with a comprehensive understanding of business operations, financial management, 
              and human resource practices.
            </Typography>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default Education;