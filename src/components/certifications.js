import React from 'react';
import { Award, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';

const Certifications = () => {
  const certifications = [
    {
      title: "Microsoft Office Specialist Excel 2019 Associate Certification",
      issuer: "Microsoft",
      type: "Professional Certification",
      year: "2024",
      skills: ["Advanced Excel", "Data Analysis", "Pivot Tables", "Formulas", "Charts"]
    }
  ];

  const workshops = [
    {
      title: "Management Seminar",
      institution: "Universiti Teknologi Mara (UiTM), Malaysia",
      type: "International Workshop",
      year: "2024",
      skills: ["Strategic Management", "Leadership", "International Business", "Cross-cultural Management"]
    },
    {
      title: "AI & Automation in MS Excel",
      institution: "Online Workshop",
      type: "Technical Training",
      year: "2024",
      skills: ["Excel Automation", "AI Tools", "Process Optimization", "Data Analytics"]
    }
  ];

  const awards = [
    {
      title: "Project Management Institute Member",
      organization: "PMI Kerala Chapter",
      type: "Professional Membership",
      description: "Active member contributing to project management best practices"
    },
    {
      title: "Finance Game Head - NEGOCIO'24",
      organization: "National Level Management Fest",
      type: "Leadership Role",
      description: "Led finance-related competitions at national management festival"
    },
    {
      title: "Placement Cell Coordinator & President of College Finance Club",
      organization: "St George's College",
      type: "Student Leadership",
      description: "Coordinated placement activities and led college finance club initiatives"
    }
  ];

  return (
    <Box id="certifications" sx={{ py: 10, bgcolor: 'background.paper' }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" fontWeight="bold" color="primary" mb={2}>
            Certifications & Achievements
          </Typography>
          <Box sx={{ width: 96, height: 6, mx: 'auto', borderRadius: 3, background: 'linear-gradient(90deg, #3b82f6, #059669)' }} />
          <Typography variant="h6" color="text.secondary" mt={3} maxWidth={600} mx="auto">
            Continuous learning through professional certifications, workshops, and leadership roles
          </Typography>
        </Box>

        {/* Professional Certifications */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h5" fontWeight="bold" color="primary" mb={3} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Award style={{ color: '#1976d2', marginRight: 8 }} size={28} />
            Professional Certifications
          </Typography>
          <Grid container spacing={3}>
            {certifications.map((cert, index) => (
              <Grid item xs={12} key={index}>
                <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
                  <Typography variant="h6" fontWeight="bold" color="primary" mb={1}>{cert.title}</Typography>
                  <Typography variant="subtitle1" color="#1976d2" fontWeight="bold">{cert.issuer}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                    <Chip label={cert.type} color="primary" size="small" sx={{ bgcolor: '#e3f2fd', color: '#1976d2', fontWeight: 500 }} />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Calendar size={16} style={{ marginRight: 4 }} />
                      <Typography variant="body2">{cert.year}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                    {cert.skills.map((skill, idx) => (
                      <Chip key={idx} label={skill} size="small" sx={{ bgcolor: '#f5f5f5', color: '#333', fontWeight: 500 }} />
                    ))}
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Workshops & Training */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h5" fontWeight="bold" color="primary" mb={3} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ExternalLink style={{ color: '#059669', marginRight: 8 }} size={28} />
            Workshops & Training
          </Typography>
          <Grid container spacing={3}>
            {workshops.map((workshop, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
                  <Typography variant="h6" fontWeight="bold" color="primary" mb={1}>{workshop.title}</Typography>
                  <Typography variant="subtitle1" color="#059669" fontWeight="bold">{workshop.institution}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                    <Chip label={workshop.type} size="small" sx={{ bgcolor: '#e0f7fa', color: '#059669', fontWeight: 500 }} />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Calendar size={14} style={{ marginRight: 4 }} />
                      <Typography variant="body2">{workshop.year}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                    {workshop.skills.map((skill, idx) => (
                      <Chip key={idx} label={skill} size="small" sx={{ bgcolor: '#f5f5f5', color: '#333', fontWeight: 500 }} />
                    ))}
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Awards & Activities */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h5" fontWeight="bold" color="primary" mb={3} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CheckCircle2 style={{ color: '#8e24aa', marginRight: 8 }} size={28} />
            Awards & Leadership Activities
          </Typography>
          <Grid container spacing={3}>
            {awards.map((award, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
                  <Typography variant="h6" fontWeight="bold" color="primary" mb={1}>{award.title}</Typography>
                  <Typography variant="subtitle2" color="#8e24aa" fontWeight="bold">{award.organization}</Typography>
                  <Chip label={award.type} size="small" sx={{ bgcolor: '#f3e5f5', color: '#8e24aa', fontWeight: 500, mt: 1 }} />
                  <Typography variant="body2" color="text.secondary" mt={2}>{award.description}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Languages */}
        <Box sx={{ mt: 10, textAlign: 'center' }}>
          <Typography variant="h5" fontWeight="bold" color="primary" mb={3}>Languages</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
            {["English", "Malayalam", "Tamil"].map((language, index) => (
              <Box key={index} sx={{ textAlign: 'center' }}>
                <Box sx={{ width: 64, height: 64, bgcolor: 'linear-gradient(90deg, #3b82f6, #059669)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: 24, mb: 1, boxShadow: 3 }}>
                  {language[0]}
                </Box>
                <Typography fontWeight={500} color="text.primary">{language}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Certifications;