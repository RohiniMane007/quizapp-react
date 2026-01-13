import { Card, Button, Form, Container } from "react-bootstrap";
import { useState } from "react";

function CustomCard({ question, index, onSubmit }) {
  const [selectedOption, setSelectedOption] = useState("");

  return (
    <Container className="d-flex justify-content-center mt-4">

    <Card className="shadow-sm mb-4" style={{ width: "22rem" }}>
      <Card.Body>
        <Card.Title className="mb-3">
          Question {index + 1}
        </Card.Title>

        <Card.Text className="fw-semibold">
          {question.text}
        </Card.Text>

        <Form>
          {question.options.map((option, i) => (
            <Form.Check
              key={i}
              type="radio"
              name={`question-${index}`}
              label={option}
              value={option}
              checked={selectedOption === option}
              onChange={(e) => setSelectedOption(e.target.value)}
              className="mb-2"
            />
          ))}
        </Form>

        <Button
          variant="primary"
          className="mt-3 w-100"
          disabled={!selectedOption}
          onClick={() => onSubmit(selectedOption)}
        >
          Submit Answer
        </Button>
      </Card.Body>
    </Card>
    </Container>
  );
}

export default CustomCard;
