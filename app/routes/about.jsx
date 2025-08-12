import { Link } from "react-router";

export function meta() {
  return [
    { title: "About Us" },
    { name: "description", content: "Learn more about us!" },
  ];
}

export default function About() {
  return (
    <div>
      <h1>About Us</h1>
      <p>This is the About page.</p>

      <br />
      <Link to="/">Home</Link>
    </div>
  );
}