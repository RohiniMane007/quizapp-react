import { useState } from "react";
// import CustomCard from "./CustomCard.jsx";
import CustomCard from "./Components/CustomCard";
import "./App.css";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      text: "What is the default port of Spring Boot?",
      options: ["3000", "4200", "8080", "9090"],
    },
    {
      text: "Which annotation is used to create REST APIs?",
      options: ["@Controller", "@Service", "@RestController", "@Repository"],
    },
  ];

  const handleSubmit = (answer) => {
    setAnswers({
      ...answers,
      [currentQuestion]: answer,
    });

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      console.log("Quiz Finished:", answers);
      alert("Quiz Completed!");
    }
  };

  return (
    // <div className="border rounded p-4">
      <CustomCard
        index={currentQuestion}
        question={questions[currentQuestion]}
        onSubmit={handleSubmit}
      />
    // </div>
  );
}

export default App;
