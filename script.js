body {
  font-family: 'Roboto', sans-serif;
  margin: 0;
  background: #f4f7fa;
  color: #333;
}

header {
  background: #004080; /* Dark blue – professional school color; change if needed */
  color: white;
  text-align: center;
  padding: 1.8rem 1rem;
}

nav {
  background: #0060c0;
  padding: 1rem;
  text-align: center;
}

nav button {
  background: white;
  border: none;
  margin: 0.4rem;
  padding: 0.7rem 1.4rem;
  cursor: pointer;
  border-radius: 6px;
  font-weight: 500;
  font-size: 1rem;
}

nav button:hover { background: #e6f2ff; }

main {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1.5rem;
}

section {
  display: none;
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

section.active { display: block; }

h2 { color: #004080; margin-bottom: 1.2rem; }

table {
  width: 100%;
  border-collapse: collapse;
  margin: 1.2rem 0;
}

th, td {
  border: 1px solid #ddd;
  padding: 0.9rem;
  text-align: center;
}

th { background: #e6f0ff; color: #004080; }

button {
  background: #0060c0;
  color: white;
  border: none;
  padding: 0.8rem 1.4rem;
  margin: 0.6rem 0;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
}

button:hover { background: #004080; }

textarea, input {
  width: 100%;
  padding: 0.8rem;
  margin: 0.6rem 0;
  border: 1px solid #ccc;
  border-radius: 6px;
  box-sizing: border-box;
  font-size: 1rem;
}

footer {
  text-align: center;
  padding: 1.5rem;
  background: #004080;
  color: white;
  margin-top: 3rem;
}

/* Mobile responsive */
@media (max-width: 768px) {
  nav button { display: block; margin: 0.6rem auto; width: 90%; }
  table, thead, tbody, th, td, tr { display: block; }
  thead tr { position: absolute; top: -9999px; left: -9999px; }
  tr { border: 1px solid #ccc; margin-bottom: 1.2rem; }
  td { border: none; border-bottom: 1px solid #eee; position: relative; padding-left: 50%; text-align: right; }
  td:before { position: absolute; top: 8px; left: 8px; width: 45%; padding-right: 10px; white-space: nowrap; font-weight: bold; text-align: left; }
  td:nth-of-type(1):before { content: "Time"; }
  td:nth-of-type(2):before { content: "Monday"; }
  td:nth-of-type(3):before { content: "Tuesday"; }
  td:nth-of-type(4):before { content: "Wednesday"; }
  td:nth-of-type(5):before { content: "Thursday"; }
  td:nth-of-type(6):before { content: "Friday"; }
}