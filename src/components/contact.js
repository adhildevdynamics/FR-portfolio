
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send the form data to a server
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Mail className="text-blue-600" size={24} />,
      label: "Email",
      value: "fazlurahman2002@gmail.com",
      action: () => window.open('mailto:fazlurahman2002@gmail.com')
    },
    {
      icon: <Phone className="text-emerald-600" size={24} />,
      label: "Phone",
      value: "+91 9207369704",
      action: () => window.open('tel:+919207369704')
    },
    {
      icon: <MapPin className="text-purple-600" size={24} />,
      label: "Location",
      value: "Kottayam, Kerala, India",
      action: null
    },
    {
      icon: <Linkedin className="text-orange-600" size={24} />,
      label: "LinkedIn",
      value: "linkedin.com/in/fazlurahmanps",
      action: () => window.open('http://linkedin.com/in/fazlurahmanps', '_blank')
    }
  ];

  return (
    <Box id="contact" sx={{ py: 10, bgcolor: 'background.paper' }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" fontWeight="bold" color="primary" mb={2}>
            Get In Touch
          </Typography>
          <Box sx={{ width: 96, height: 6, mx: 'auto', borderRadius: 3, background: 'linear-gradient(90deg, #3b82f6, #059669)' }} />
          <Typography variant="h6" color="text.secondary" mt={3} maxWidth={600} mx="auto">
            Ready to discuss opportunities in finance and human resources? Let's connect and explore how we can work together.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: 6 }}>
          {/* Contact Information */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Typography variant="h5" fontWeight="bold" color="primary" mb={2}>Contact Information</Typography>
            {contactInfo.map((info, index) => (
              <Paper
                key={index}
                elevation={2}
                sx={{ display: 'flex', alignItems: 'center', p: 2, mb: 2, cursor: info.action ? 'pointer' : 'default', transition: '0.3s', '&:hover': info.action ? { boxShadow: 6, transform: 'scale(1.05)' } : {} }}
                onClick={info.action || undefined}
              >
                <Box sx={{ p: 1.5, bgcolor: '#e3f2fd', borderRadius: 2, mr: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {info.icon}
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary" fontWeight={500}>{info.label}</Typography>
                  <Typography variant="h6" color="text.primary">{info.value}</Typography>
                </Box>
              </Paper>
            ))}

            <Paper sx={{ p: 3, mt: 2, bgcolor: 'linear-gradient(90deg, #1976d2 50%, #059669 100%)', color: 'white', borderRadius: 3 }}>
              <Typography variant="h6" fontWeight="bold" mb={1}>Current Status</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Box sx={{ width: 12, height: 12, bgcolor: '#059669', borderRadius: '50%', animation: 'pulse 1s infinite' }} />
                <Typography color="#059669" fontWeight={500}>Available for Opportunities</Typography>
              </Box>
              <Typography variant="body2" color="white">
                Currently pursuing MBA (2023-2025) and seeking full-time positions in Finance, HR, or related fields. Open to internships and project-based work.
              </Typography>
            </Paper>
          </Box>

          {/* Contact Form */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" fontWeight="bold" color="primary" mb={2}>Send a Message</Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  fullWidth
                />
                <TextField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  fullWidth
                />
              </Box>
              <TextField
                label="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                fullWidth
              />
              <TextField
                label="Message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                multiline
                rows={6}
                fullWidth
              />
              <Button
                type="submit"
                disabled={isSubmitted}
                variant="contained"
                color="primary"
                sx={{ py: 2, fontWeight: 'bold', fontSize: 16, borderRadius: 2, boxShadow: 2, display: 'flex', alignItems: 'center', gap: 1 }}
                fullWidth
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle size={20} />
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Send Message</span>
                  </>
                )}
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Contact;