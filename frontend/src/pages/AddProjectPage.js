import React, { useState } from "react";
import axios from "axios";
import { Container, TextField, Button, Typography, Alert } from "@mui/material";

const AddProjectPage = () => {
  const [formData, setFormData] = useState({ name: "", description: "", status: "" });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/projects", formData);
      setMessage("✅ Project added successfully!");
      setFormData({ name: "", description: "", status: "" });
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to add project.");
    }
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>Add New Project</Typography>
      {message && <Alert severity="info">{message}</Alert>}
      <form onSubmit={handleSubmit}>
        <TextField fullWidth margin="normal" label="Project Name" name="name" value={formData.name} onChange={handleChange} required />
        <TextField fullWidth margin="normal" label="Description" name="description" value={formData.description} onChange={handleChange} required />
        <TextField fullWidth margin="normal" label="Status" name="status" value={formData.status} onChange={handleChange} required />
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>Add Project</Button>
      </form>
    </Container>
  );
};

export default AddProjectPage;
