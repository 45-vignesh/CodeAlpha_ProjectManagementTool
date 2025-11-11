import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
} from "@mui/material";

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Fetch all projects from backend
  const fetchProjects = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/projects");
      setProjects(response.data);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  // Add new project
  const handleAddProject = async () => {
    if (!title || !description) return alert("Please fill in all fields!");

    try {
      await axios.post("http://localhost:5000/api/projects", {
        title,
        description,
      });
      setTitle("");
      setDescription("");
      fetchProjects(); // refresh list
    } catch (err) {
      console.error("Error adding project:", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        🚀 Project Management Dashboard
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={5}>
          <TextField
            fullWidth
            label="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} md={5}>
          <TextField
            fullWidth
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} md={2}>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleAddProject}
            sx={{ height: "100%" }}
          >
            Add Project
          </Button>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {projects.map((proj) => (
          <Grid item xs={12} md={4} key={proj._id}>
            <Card elevation={4}>
              <CardContent>
                <Typography variant="h6">{proj.title}</Typography>
                <Typography color="text.secondary">
                  {proj.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default ProjectsPage;
