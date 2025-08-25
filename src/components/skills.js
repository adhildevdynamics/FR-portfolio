import React, { useEffect, useRef, useState } from 'react';
import { Monitor, MessageCircle, Users, Calculator, UserCheck, BarChart3, Brain } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      icon: <Monitor style={{ color: '#2563eb' }} size={24} />,
      title: "Microsoft Office",
      description: "Excel, Word, PowerPoint",
      level: 95,
      color: "#2563eb"
    },
    {
      icon: <MessageCircle style={{ color: '#059669' }} size={24} />,
      title: "Effective Communication",
      description: "Multilingual: English, Malayalam, Tamil",
      level: 90,
      color: "#059669"
    },
    {
      icon: <Users style={{ color: '#8b5cf6' }} size={24} />,
      title: "HR Operations & Compliance",
      description: "Policy implementation and workforce management",
      level: 85,
      color: "#8b5cf6"
    },
    {
      icon: <UserCheck style={{ color: '#f59e42' }} size={24} />,
      title: "Talent Acquisition & Onboarding",
      description: "Recruitment and employee integration",
      level: 80,
      color: "#f59e42"
    },
    {
      icon: <Calculator style={{ color: '#ef4444' }} size={24} />,
      title: "Financial Analysis",
      description: "SAP, reporting, and planning expertise",
      level: 88,
      color: "#ef4444"
    },
    {
      icon: <BarChart3 style={{ color: '#6366f1' }} size={24} />,
      title: "Team Leadership & Coordination",
      description: "Project management and team guidance",
      level: 82,
      color: "#6366f1"
    },
    {
      icon: <Brain style={{ color: '#ec4899' }} size={24} />,
      title: "Analytical Thinking & Problem Solving",
      description: "Strategic analysis and solution development",
      level: 87,
      color: "#ec4899"
    }
  ];

  const getColorClasses = (color) => {
    return color;
  };

  return (
    <Box ref={sectionRef} id="skills" sx={{ py: 10, bgcolor: 'background.paper' }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" fontWeight="bold" color="primary" mb={2}>
            Skills & Expertise
          </Typography>
          <Box sx={{ width: 96, height: 6, mx: 'auto', borderRadius: 3, background: 'linear-gradient(90deg, #3b82f6, #059669)' }} />
          <Typography variant="h6" color="text.secondary" mt={3} maxWidth={600} mx="auto">
            A comprehensive skill set combining technical expertise, leadership abilities, and analytical thinking to drive business success.
          </Typography>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr', lg: '1fr 1fr 1fr' }, gap: 4 }}>
          {skills.map((skill, index) => (
            <Paper key={index} elevation={3} sx={{ p: 4, borderRadius: 3, transition: '0.3s', '&:hover': { boxShadow: 8, transform: 'scale(1.05)' } }}>
              {/* Icon and Title */}
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box sx={{ p: 1.5, bgcolor: '#e3e3e3', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {skill.icon}
                </Box>
                <Box sx={{ ml: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold" color="primary">
                    {skill.title}
                  </Typography>
                </Box>
              </Box>

              {/* Description */}
              <Typography color="text.secondary" mb={2}>
                {skill.description}
              </Typography>

              {/* Progress Bar */}
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Typography fontSize={14} color="text.secondary">Proficiency</Typography>
                  <Typography fontSize={14} fontWeight={600} color="primary">{skill.level}%</Typography>
                </Box>
                <Box sx={{ width: '100%', bgcolor: '#e0e0e0', borderRadius: 999, height: 8 }}>
                  <Box
                    sx={{
                      height: 8,
                      borderRadius: 999,
                      bgcolor: skill.color,
                      width: isVisible ? `${skill.level}%` : '0%',
                      transition: 'width 1s ease-out',
                      transitionDelay: `${index * 100}ms`
                    }}
                  />
                </Box>
              </Box>
            </Paper>
          ))}
        </Box>

        {/* Additional Skills Tags */}
        <Box sx={{ mt: 10, textAlign: 'center' }}>
          <Typography variant="h5" fontWeight="bold" color="primary" mb={3}>Additional Competencies</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2 }}>
            {["SAP Systems", "Invoice Processing", "Financial Reporting", "Project Management",
              "Compliance Management", "Stakeholder Relations", "Process Improvement",
              "Data Analysis", "Strategic Planning", "Cross-functional Collaboration"
            ].map((tag, index) => (
              <Chip
                key={index}
                label={tag}
                sx={{ bgcolor: '#23272a', color: '#e0e0e0', fontWeight: 500, borderRadius: 999, fontSize: 14, border: '1px solid #374151', m: 0.5, '&:hover': { bgcolor: 'primary.main', color: 'white' } }}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Skills;