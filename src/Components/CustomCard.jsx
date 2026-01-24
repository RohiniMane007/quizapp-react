import { Card, Button, Form } from "react-bootstrap";
import { useEffect, useState } from "react";

function CustomCard({ question, index, onSubmit }) {
  const [selectedOption, setSelectedOption] = useState(null);

  // Reset selection when question changes
  useEffect(() => {
    setSelectedOption(null);
  }, [question]);

  const handleSubmit = () => {
    if (selectedOption) {
      onSubmit(selectedOption);
    }
  };

  return (
    <div className="screen-wrapper">
      <Card className="quiz-card">
        <Card.Body>
          <div className="question-number">
            Question {index + 1}
          </div>

          <div className="question-text">
            {question.text}
          </div>

          <Form className="options-group">
            {question.options.map((option, i) => (
              <Form.Check
                key={i}
                type="radio"
                id={`q-${index}-opt-${i}`}
                name={`question-${index}`}
                label={option}
                checked={selectedOption === option}
                onChange={() => setSelectedOption(option)}
                className={`option ${
                  selectedOption === option ? "active" : ""
                }`}
              />
            ))}
          </Form>

          <Button
            className="submit-btn"
            disabled={!selectedOption}
            onClick={handleSubmit}
          >
            Continue
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default CustomCard;
