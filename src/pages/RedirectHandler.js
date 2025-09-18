import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Alert, Typography } from "@mui/material";

export default function RedirectHandler() {
  const { shortcode } = useParams();
  const [error, setError] = useState("");

  useEffect(() => {
    const urls = JSON.parse(localStorage.getItem("urls") || "{}");
    const entry = urls[shortcode];

    if (!entry) {
      setError("Link does not exist.");
      return;
    }

    const now = new Date();
    const expiresAt = new Date(entry.expiresAt);

    if (expiresAt < now) {
      setError("Link has expired.");
      return;
    }

    // Record the click
    entry.clicks.push({
      timestamp: now.toISOString(),
      referrer: document.referrer || "direct",
      location: "India"
    });

    urls[shortcode] = entry;
    localStorage.setItem("urls", JSON.stringify(urls));

    // Redirect safely
    window.location.href = entry.longUrl.startsWith("http")
      ? entry.longUrl
      : "https://" + entry.longUrl;

  }, [shortcode]);

  if (error) {
    return (
      <Container style={{ marginTop: "20px" }}>
        <Alert severity="error">{error}</Alert>
        <Typography>Shortcode: {shortcode}</Typography>
      </Container>
    );
  }

  return null; // Redirecting, nothing to render
}
