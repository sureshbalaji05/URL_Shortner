import React from "react";
import { Container, Typography, Card, CardContent } from "@mui/material";

export default function StatsPage() {
  const urls = JSON.parse(localStorage.getItem("urls") || "{}");

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Statistics</Typography>
      {Object.entries(urls).map(([code, info]) => (
        <Card key={code} style={{ marginTop: "10px" }}>
          <CardContent>
            <Typography>Short URL: http://localhost:3000/{code}</Typography>
            <Typography>Created: {new Date(info.createdAt).toLocaleString()}</Typography>
            <Typography>Expires: {new Date(info.expiresAt).toLocaleString()}</Typography>
            <Typography>Total Clicks: {info.clicks.length}</Typography>
            {info.clicks.map((click, i) => (
              <Typography key={i}>
                {click.timestamp} | {click.referrer} | {click.location}
              </Typography>
            ))}
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}
