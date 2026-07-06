import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
  });
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
  
    if (!formData.name || !formData.email || !formData.course) {
      setMessage("Please fill all fields before submitting.");
      return;
    }
  
    setMessage(`Thank you ${formData.name}. Your interest in ${formData.course} has been recorded.`);
  }
  return (
    <div className="app">
      <h1>Course Interest Form</h1>
      <p>Tell us which course you are interested in.</p>

      <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }

          />

          <label>Course</label>
          <select
            value={formData.course}
            onChange={(e) =>
              setFormData({ ...formData, course: e.target.value })
            }
          >
            <option value="">Select a course</option>
            <option value="React">React</option>
            <option value="Next.js">Next.js</option>
            <option value="Python Backend">Python Backend</option>
          </select>

          <button type="submit">Submit Interest</button>
        </form>

        {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;