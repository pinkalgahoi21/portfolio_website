"use client";
import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Menu, X, Copy, Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { portfolio as p } from "../data/portfolio";
export function Header() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: light)");
    function sync() {
      try {
        if (!localStorage.getItem("theme"))
          document.documentElement.dataset.theme = media.matches
            ? "light"
            : "dark";
      } catch {}
    }
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="wrap bar">
        <a href="#home" className="brand">
          <b>
            PG<span>.</span>
          </b>
          <strong>{p.name}</strong>
        </a>
        <nav className={open ? "opened" : ""} id="navigation" aria-label="Main">
          {p.nav.map((n) => (
            <a
              key={n}
              href={"#" + n.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="controls">
          <button
            aria-label="Toggle color theme"
            onClick={() => {
              const t =
                document.documentElement.dataset.theme === "light"
                  ? "dark"
                  : "light";
              document.documentElement.dataset.theme = t;
              try {
                localStorage.setItem("theme", t);
              } catch {}
            }}
          >
            <Sun className="sun" />
            <Moon className="moon" />
          </button>
          <button
            className="menu"
            ref={trigger}
            aria-label="Navigation menu"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function CopyEmail() {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <>
      <button
        className="btn"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(p.email);
            setMessage("Email copied");
          } catch {
            setMessage(p.email);
          }
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setMessage(""), 3500);
        }}
      >
        {message === "Email copied" ? <Check /> : <Copy />} Copy email
      </button>
      <span role="status" className={message ? "toast" : ""}>
        {message}
      </span>
    </>
  );
}
export function Section({
  name,
  id,
  children,
}: {
  name: string;
  id?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      id={id ?? name.toLowerCase()}
      initial={false}
      whileInView={reduce ? undefined : { y: [5, 0], opacity: [0.93, 1] }}
      viewport={{ once: true }}
      className="section"
    >
      <h2>{name}</h2>
      {children}
    </motion.section>
  );
}
