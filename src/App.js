import React from "react";
import { Card, Button, Container } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";
import "./App.css";

const firstName = "Amira";

const greetingAvatarUrl =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80";

function App() {
  const hasName = Boolean(firstName && firstName.trim());

  return (
    <div className="checkpoint-backdrop py-5 min-vh-100 d-flex align-items-center">
      <Container className="d-flex flex-column align-items-center gap-4">
        <Card className="product-card shadow-lg border-0 overflow-hidden">
          <Image />
          <Card.Body className="p-4">
            <Price />
            <Name />
            <Description />
            <div className="mt-4 d-grid">
              <Button variant="dark" size="lg" className="rounded-3">
                Add to Cart
              </Button>
            </div>
          </Card.Body>
        </Card>

        <div className="greeting-banner text-center p-3 px-4 rounded-4 shadow-sm">
          <p className="greeting-text mb-0 fw-semibold">
            {hasName ? `Hello, ${firstName}!` : "Hello, there!"}
          </p>
          {hasName && (
            <img
              src={greetingAvatarUrl}
              alt={`${firstName}'s profile avatar`}
              className="greeting-avatar mt-3 rounded-circle shadow"
            />
          )}
        </div>
      </Container>
    </div>
  );
}

export default App;