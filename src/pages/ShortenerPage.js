import React, { useState } from "react";
import { Container, TextField, Button, Typography, Card, CardContent } from "@mui/material";
import { generateShortcode, validateUrl } from "../utils/helpers";

export default function ShortenerPage() {
  const [longUrl, setLongUrl] = useState("");
  const [shortcode, setShortcode] = useState("");
  const [validity, setValidity] = useState(""); // in minutes
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    setError("");

    if (!longUrl) {
      setError("Please enter a URL");
      return;
    }

    if (!validateUrl(longUrl)) {
      setError("Invalid URL");
      return;
    }

    const urls = JSON.parse(localStorage.getItem("urls") || "{}");
    const code = shortcode || generateShortcode();

    if (urls[code]) {
      setError("Shortcode already exists. Try another one.");
      return;
    }

    const createdAt = new Date();
    const minutes = validity ? parseInt(validity) : 30;
    const expiresAt = new Date(createdAt.getTime() + minutes * 60000);

    const entry = {
      longUrl: longUrl.startsWith("http") ? longUrl : "https://" + longUrl,
      shortcode: code,
      createdAt: createdAt.toISOString(),
      expiresAt: expiresAt.toISOString(),
      clicks: []
    };

    urls[code] = entry;
    localStorage.setItem("urls", JSON.stringify(urls));
    setResult(entry);
    setLongUrl("");
    setShortcode("");
    setValidity("");
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: "20px" }}>
      <TextField
        fullWidth
        label="Long URL"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        margin="normal"
      />
      <TextField
        fullWidth
        label="Custom Shortcode (optional)"
        value={shortcode}
        onChange={(e) => setShortcode(e.target.value)}
        margin="normal"
      />
      <TextField
        fullWidth
        label="Validity (minutes, optional)"
        type="number"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
        margin="normal"
      />
      <Button
        variant="contained"
        color="primary"
        onClick={handleSubmit}
        style={{ marginTop: "10px" }}
      >
        Shorten URL
      </Button>

      {error && (
        <Typography color="error" style={{ marginTop: "10px" }}>
          {error}
        </Typography>
      )}

     {result && (
  <Card style={{ marginTop: "20px" }}>
    <CardContent>
      <Typography>
        Short URL:{" "}
        <a
          href={`${window.location.origin}/${result.shortcode}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {window.location.origin}/{result.shortcode}
        </a>
      </Typography>
      <Typography>
        Expires at: {new Date(result.expiresAt).toLocaleString()}
      </Typography>
    </CardContent>
  </Card>
)}

    </Container>
  );
}
