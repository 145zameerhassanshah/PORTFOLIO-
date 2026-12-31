import { FiArrowUp } from "react-icons/fi";
export default function Footer({ profile }) {
  return (
    <footer className="wrap">
      © {new Date().getFullYear()} {profile.name}
      <a href="#home">
        Back to top <FiArrowUp />
      </a>
    </footer>
  );
}
