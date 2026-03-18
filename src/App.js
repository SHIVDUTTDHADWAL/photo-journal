import { useEffect, useState } from "react";
import Header from "./components/Header";
import PhotoCard from "./components/PhotoCard";
import journalEntries from "./data";

const storageKey = "photo-journal-entries";

const emptyForm = {
  title: "",
  location: "",
  date: "",
  image: "",
  description: ""
};

function App() {
  const [entries, setEntries] = useState(() => {
    const savedEntries = localStorage.getItem(storageKey);

    if (savedEntries) {
      return JSON.parse(savedEntries);
    }

    return journalEntries;
  });
  const [formData, setFormData] = useState(emptyForm);
  const [selectedFileName, setSelectedFileName] = useState("");

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(entries));
  }, [entries]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setSelectedFileName(file.name);
      setFormData((currentData) => ({
        ...currentData,
        image: reader.result
      }));
    };

    reader.readAsDataURL(file);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newEntry = {
      id: Date.now(),
      title: formData.title || "Untitled Memory",
      location: formData.location || "Unknown place",
      date: formData.date || "No date added",
      image:
        formData.image ||
        "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80",
      description: formData.description || "No story added yet."
    };

    setEntries((currentEntries) => [newEntry, ...currentEntries]);
    setFormData(emptyForm);
    setSelectedFileName("");
  }

  function handleDelete(id) {
    setEntries((currentEntries) =>
      currentEntries.filter((entry) => entry.id !== id)
    );
  }

  return (
    <div className="app">
      <Header />

      <section className="entry-form-section">
        <div className="entry-form-section__heading">
          <h2>Add a new memory</h2>
          <p>
            Write a small story, paste a photo link, and save the day with it.
          </p>
        </div>

        <form className="entry-form" onSubmit={handleSubmit}>
          <input
            name="title"
            type="text"
            placeholder="Entry title"
            value={formData.title}
            onChange={handleChange}
          />
          <input
            name="location"
            type="text"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
          />
          <input
            name="date"
            type="text"
            placeholder="Day or date"
            value={formData.date}
            onChange={handleChange}
          />
          <input
            name="image"
            type="text"
            placeholder="Photo URL"
            value={formData.image}
            onChange={handleChange}
          />
          <label className="file-input">
            <span>Add photo from your computer</span>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            <small>{selectedFileName || "No local photo selected yet"}</small>
          </label>
          <textarea
            name="description"
            placeholder="Write something about this photo"
            rows="4"
            value={formData.description}
            onChange={handleChange}
          />
          <button type="submit">Add to journal</button>
        </form>
      </section>

      <main className="journal-grid">
        {entries.map((entry) => (
          <PhotoCard
            key={entry.id}
            title={entry.title}
            location={entry.location}
            date={entry.date}
            image={entry.image}
            description={entry.description}
            onDelete={() => handleDelete(entry.id)}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
