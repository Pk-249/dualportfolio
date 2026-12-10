"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { socialChannels } from "../data/portfolio";
import { RevealBlock, ViewportReveal } from "./MotionPrimitives";

function ChannelMark({ id }: { id: string }) {
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.418 2.865 8.163 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.866-.013-1.7-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.607.069-.607 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.56 9.56 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.338 4.695-4.566 4.942.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.749 0 .268.18.58.688.482C19.165 20.177 22 16.432 22 12.017 22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case "fiverr":
      return <span className="social-brand-letter">fi</span>;
    case "upwork":
      return <span className="social-brand-letter">Up</span>;
    case "behance":
      return <span className="social-brand-letter">Be</span>;
    case "dribbble":
      return <span className="social-brand-letter">Dr</span>;
    case "linktree":
      return <span className="social-brand-letter">↗</span>;
    case "email":
      return <Mail size={19} />;
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.849 3.37-1.849 3.601 0 4.267 2.369 4.267 5.455v6.285zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.814 20.452H3.86V9h2.955v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M22 3 2 10.5l7 2.5 2.5 7L22 3zm-11 9 7-6-5.5 8.5L11 12z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M18.244 2H21.5l-7.11 8.126L22.75 22h-6.5l-5.1-6.663L5.3 22H2.04l7.61-8.7L1.5 2h6.67l4.61 6.06L18.244 2zm-1.14 18h1.8L6.57 3.9H4.64L17.104 20z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.376.55A3.016 3.016 0 0 0 .502 6.186C0 8.057 0 12 0 12s0 3.943.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.5 12 20.5 12 20.5s7.505 0 9.376-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.943 24 12 24 12s0-3.943-.502-5.814zM9.6 15.5v-7l6 3.5-6 3.5z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M20.317 4.369a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.445.866-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.078-.037A19.736 19.736 0 0 0 3.588 4.37a.07.07 0 0 0-.032.027C.533 8.873-.32 13.266.099 17.605a.082.082 0 0 0 .033.056 19.92 19.92 0 0 0 6.002 3.03.077.077 0 0 0 .084-.026c.461-.63.874-1.295 1.226-1.99a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.076.076 0 0 1-.008-.125c.126-.094.252-.19.372-.288a.074.074 0 0 1 .078-.01c3.926 1.795 8.18 1.795 12.06 0a.075.075 0 0 1 .079.01c.12.098.246.194.372.288a.076.076 0 0 1-.008.125 12.94 12.94 0 0 1-1.873.892.076.076 0 0 0-.041.106c.352.695.765 1.36 1.226 1.99a.077.077 0 0 0 .084.026 19.88 19.88 0 0 0 6.002-3.03.082.082 0 0 0 .033-.056c.5-5.02-.839-9.38-3.457-13.21a.07.07 0 0 0-.032-.027z" />
        </svg>
      );
  }
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("muhammadismail249007@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="subpage contact-section">
      <RevealBlock>
        <span className="section-kicker">06 / CONNECT</span>

        <h1 className="subpage-title">
          Let&apos;s
          <br />
          <span>connect.</span>
        </h1>

        <p className="subpage-description">
          Find me across the internet. Reach out, explore or follow what
          I&apos;m building.
        </p>

        <div className="contact-direct-bar">
          <div>
            <span className="section-kicker">DIRECT ADDRESS</span>
            <strong>muhammadismail249007@gmail.com</strong>
          </div>

          <button
            type="button"
            className="copy-email-btn"
            onClick={handleCopyEmail}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? "COPIED" : "COPY EMAIL"}</span>
          </button>
        </div>
      </RevealBlock>

      <div className="social-grid">
        {socialChannels.map((channel, idx) => (
          <ViewportReveal key={channel.id} delay={idx * 0.04}>
            <a
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              className={`social-card tone-${channel.tone}`}
            >
              <div className="social-card-top">
                <span className="social-card-icon">
                  <ChannelMark id={channel.id} />
                </span>
                <ArrowUpRight size={16} className="social-card-arrow" />
              </div>

              <div className="social-card-body">
                <span className="section-kicker">{channel.category}</span>
                <h3>{channel.label}</h3>
                <p>{channel.handle}</p>
              </div>
            </a>
          </ViewportReveal>
        ))}
      </div>
    </div>
  );
}
