import { useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <>
      <header>
        <h1>Puja Priya Moran</h1>
        <p>Computer Science Undergraduate | AI Enthusiast</p>
      </header>

      <section>
        <h2>About Me</h2>
        <p>
            I am a passionate Computer Science undergraduate with a keen interest in 
            Artificial Intelligence and software development. I enjoy learning new 
            technologies, building practical projects, and enhancing my problem-solving abilities.
        </p>
      </section>

      <h3>Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </>
  );
}

export default Home;