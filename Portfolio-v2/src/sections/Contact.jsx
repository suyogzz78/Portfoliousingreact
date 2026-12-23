import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SectionHead } from "../components/Chrome";
import FooterName from "../components/FooterName";
import { LINKS } from "../constant";

const { VITE_SERVICE_ID, VITE_TEMPLATE_ID, VITE_PUBLIC_KEY } = import.meta.env;
const FIELDS = [
  ["user_name", "Name", "text"],
  ["user_email", "Email", "email"],
  ["user_subject", "Subject", "text"],
];
const input = "w-full rounded-lg border border-steel/25 bg-navy-950 px-4 py-3 text-silk outline-none transition placeholder:text-steel/50 focus:border-silk focus:ring-1 focus:ring-silk";

export default function Contact() {
  const form = useRef(null);
  const [sending, setSending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!VITE_SERVICE_ID || !VITE_TEMPLATE_ID || !VITE_PUBLIC_KEY) {
      toast.error("Contact form isn't configured yet. Reach me on LinkedIn instead.");
      return;
    }
    setSending(true);
    try {
      await emailjs.sendForm(VITE_SERVICE_ID, VITE_TEMPLATE_ID, form.current, { publicKey: VITE_PUBLIC_KEY });
      form.current.reset();
      toast.success("Signal received. I'll get back to you soon.");
    } catch {
      toast.error("Couldn't send that. Please try again in a moment.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-28 md:px-8 md:py-36">
      <ToastContainer theme="dark" position="bottom-right" />
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHead index="05" label="Contact" title={<>Need something built? <span className="text-transparent [-webkit-text-stroke:1.5px_#E8EEFA]">Send a signal.</span></>}>
            Open to AI engineering roles, freelance RAG builds and interesting problems.
          </SectionHead>
          <div className="flex gap-3">
            <a href={LINKS.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-steel/25 px-5 py-3 transition hover:border-silk"><FaGithub /> suyogzz78</a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-steel/25 px-5 py-3 transition hover:border-silk"><FaLinkedin /> LinkedIn</a>
          </div>
        </div>

        <form ref={form} onSubmit={submit} className="halftone grid gap-5 rounded-3xl border border-steel/20 bg-navy-900 p-6 md:p-10">
          {FIELDS.map(([name, label, type]) => (
            <label key={name} className="grid gap-2 font-mono text-xs uppercase tracking-widest text-steel">
              {label}
              <input required name={name} type={type} autoComplete={type === "email" ? "email" : name === "user_name" ? "name" : "off"} className={`${input} font-sans text-base normal-case tracking-normal`} />
            </label>
          ))}
          <label className="grid gap-2 font-mono text-xs uppercase tracking-widest text-steel">
            Message
            <textarea required name="message" rows={5} className={`${input} resize-y font-sans text-base normal-case tracking-normal`} />
          </label>
          <button disabled={sending} className="mt-2 rounded-full bg-signal px-6 py-4 font-medium text-white transition hover:bg-[#ff4a4d] disabled:opacity-60">
            {sending ? "Sending…" : "Fire message →"}
          </button>
        </form>
      </div>

      <FooterName />
      <footer className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-steel/10 pt-8 font-mono text-xs uppercase tracking-widest text-steel md:flex-row">
        <p>© {new Date().getFullYear()} Suyog Gautam</p>
        <a href="#top" className="transition hover:text-silk">Back to top ↑</a>
      </footer>
    </section>
  );
}
