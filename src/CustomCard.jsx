import { Card, Button, Form } from "react-bootstrap";
import { useState } from "react";

function CustomCard({ question, index, onSubmit }) {
  const [selectedOption, setSelectedOption] = useState("");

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
              <label
                key={i}
                className={`option ${
                  selectedOption === option ? "active" : ""
                }`}
              >
                <input
                  type="radio"
                  name={`question-${index}`}
                  checked={selectedOption === option}
                  onChange={() => setSelectedOption(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </Form>

          <Button
            className="submit-btn"
            disabled={!selectedOption}
            onClick={() => onSubmit(selectedOption)}
          >
            Continue
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}

export default CustomCard;
