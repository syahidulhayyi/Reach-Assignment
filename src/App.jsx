
import { Link, Route, Routes } from "react-router";

import heroImg from "./assets/hero.png";
import viteLogo from "./assets/vite.svg";
import hsiLogo from "./assets/logo nb.png";

import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentVoting from "./components/StudentVoting";
import StudentDirectory from "./pages/StudentDirectory";

import "./App.css";

function ClassHome() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img
            src={heroImg}
            className="base"
            width="170"
            height="179"
            alt=""
          />

          <img
            src={hsiLogo}
            className="framework"
            alt="HSI BS logo"
          />

          <img
            src={viteLogo}
            className="vite"
            alt="Vite logo"
          />
        </div>

        <div>
          <h1>Wassup!🤟🏿</h1>
          <h2>Welcome to HSI-BS Basketball Club</h2>
          <p>My first Basket application.</p>
        </div>

        <StudentList />
        <StudentForm />

        {/* Student Voting App */}
        <StudentVoting />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default function App() {
  return (
    <>
      <nav
        aria-label="Menu kelas"
        className="flex justify-center gap-5 p-4"
      >
        <Link to="/">Beranda</Link>
        <Link to="/students">Direktori</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ClassHome />} />

        <Route
          path="/students"
          element={<StudentDirectory />}
        />

        <Route
          path="*"
          element={
            <main>
              <h1>404 — Halaman tidak ditemukan</h1>
              <Link to="/">Kembali ke Beranda</Link>
            </main>
          }
        />
      </Routes>
    </>
  );
}
