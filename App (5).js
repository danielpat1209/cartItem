import React, { useState, useEffect } from "react";
import Expenses from "./components/Expenses";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch("https://openlibrary.org/subjects/biography.json?limit=10");
        const data = await response.json();

        // פונקציה ליצירת תיאורים מותאמים אישית לכל ספר
        const generateDescription = (title) => {
          const bookTitle = title.toLowerCase();

          if (bookTitle.includes("bible")) {
            return "An ancient and sacred text that explores the creation of the world, the teachings of prophets, and the moral and spiritual principles that guide human life.";
          } else if (bookTitle.includes("gulliver's travels")) {
            return "A satirical novel that takes readers on a fantastical journey, where the protagonist encounters bizarre societies that reflect the flaws and complexities of human nature.";
          } else if (bookTitle.includes("don quixote")) {
            return "A literary masterpiece that follows the adventures of an idealistic man who embarks on a quest for chivalric glory, only to be confronted by the absurdities of his own delusions.";
          } else if (bookTitle.includes("anne of green gables")) {
            return "The story of an imaginative orphan who is mistakenly sent to live with two elderly siblings, and her journey of self-discovery, friendship, and finding a place where she belongs.";
          } else if (bookTitle.includes("narrative of the life of frederick douglass")) {
            return "A powerful autobiography by the former slave Frederick Douglass, detailing his escape from slavery, his education, and his fight for freedom and equality.";
          } else if (bookTitle.includes("leaves of grass")) {
            return "Walt Whitman’s poetry collection celebrates the beauty of the natural world, the dignity of the individual, and the interconnectedness of all life through free verse and vivid imagery.";
          } else if (bookTitle.includes("julius caesar")) {
            return "A dramatic account of betrayal, political ambition, and power struggles, set against the backdrop of ancient Rome, where the fate of a nation is altered by the actions of its leaders.";
          } else if (bookTitle.includes("dubliners")) {
            return "A collection of short stories that depict the lives of ordinary Dubliners, exploring themes of paralysis, hope, and the complexities of human existence in early 20th-century Ireland.";
          } else if (bookTitle.includes("the pilgrim's progress")) {
            return "An allegory of a man’s spiritual journey toward salvation, facing trials and temptations that challenge his faith and resolve as he strives to reach the Celestial City.";
          } else if (bookTitle.includes("sonnets")) {
            return "A collection of poetic reflections on love, beauty, time, and mortality, capturing the deep emotional complexities of the human experience in a series of 154 sonnets.";
          } else {
            return "A fascinating exploration of a unique subject, offering insights into the world and the human condition, while reflecting on themes that resonate across time and culture.";
          }
        };

        const formatBooks = data.works.map((book) => ({
          name: book.title,
          date: book.first_publish_year,
          description: book.description ? book.description.value : generateDescription(book.title),
          cover: book.cover_id ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg` : null,
        }));

        setBooks(formatBooks);
      } catch (error) {
        console.log(error);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className="App">
      <h1>Books Collection</h1>
      <Expenses items={books} />
    </div>
  );
}

export default App;
