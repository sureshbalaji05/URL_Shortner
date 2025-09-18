import React, { useState } from "react";
import { TextField, Button, Grid } from "@mui/material";
import { validateUrl } from "../utils/helpers";
import logEvent from "./logger";

export default function UrlForm({ onSubmit }) {
  const [longUrl, setLongUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [shortcode, setShortcode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!validateUrl(longUrl)) {
      setError("Invalid URL");
      logEvent("error", "Invalid URL input");
      return;
    }
    if (validity && isNaN(parseInt(validity))) {
      setError("Validity must be a number");
      logEvent("error", "Invalid validity input");
      return;
    }
    setError("");
    onSubmit(longUrl, validity, shortcode);
    setLongUrl("");
    setValidity("");
    setShortcode("");
  };

  return (
    <Grid container spacing={2} alignItems="center">
      <Grid item xs={4}>
        <TextField
          fullWidth
          label="Long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
        />
      </Grid>
      <Grid item xs={3}>
        <TextField
          fullWidth
          label="Validity (mins)"
          value={validity}
          onChange={(e) => setValidity(e.target.value)}
        />
      </Grid>
      <Grid item xs={3}>
        <TextField
          fullWidth
          label="Custom Shortcode"
          value={shortcode}
          onChange={(e) => setShortcode(e.target.value)}
        />
      </Grid>
      <Grid item xs={2}>
        <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
      </Grid>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </Grid>
  );
}
