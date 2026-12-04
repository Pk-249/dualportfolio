"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Layers, ShoppingBag } from "lucide-react";
import { MONOLITH_EASE, ViewportReveal } from "./MotionPrimitives";

export default function FeaturedProject() {
  return (
    <ViewportReveal>
      <section className="featured-project">
        <div className="featured-project-header">
          <div>
            <span className="section-kicker">SELECTED WORK / 01</span>
            <h2>
              Featured project<span>.</span>
            </h2>
          </div>
          <span className="featured-project-index">01 — 04</span>
        </div>

        <article className="featured-project-card">
          <motion.div
            className="featured-project-visual"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.3, ease: MONOLITH_EASE }}
          >
            <div className="featured-browser">
              <div className="featured-browser-bar">
                <div className="featured-browser-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="featured-browser-address">
                  jidderhs-heaven / storefront
                </div>
              </div>

              <div className="featured-store">
                <div className="featured-store-nav">
                  <strong>
                    JH<span>.</span>
                  </strong>
                  <div>
                    <span>SHOP</span>
                    <span>COLLECTIONS</span>
                    <span>ABOUT</span>
                  </div>
                  <span className="featured-store-cart">
                    <ShoppingBag size={10} /> BAG (0)
                  </span>
                </div>

                <div className="featured-store-hero">
                  <div className="featured-store-copy">
                    <span>CURATED FOR EVERYDAY</span>
                    <h3>
                      Everyday essentials.
                      <br />
                      Elevated.
                    </h3>
                    <p>Discover pieces made for your everyday moments.</p>
                    <div className="featured-store-button">
                      EXPLORE SHOP <ArrowUpRight size={11} />
                    </div>
                  </div>

                  <div className="featured-store-art" aria-hidden="true">
                    <div className="featured-art-circle" />
                    <div className="featured-art-product featured-art-product-one" />
                    <div className="featured-art-product featured-art-product-two" />
                    <div className="featured-art-product featured-art-product-three" />
                  </div>
                </div>

                <div className="featured-store-bottom">
                  <span>APPAREL</span>
                  <span>BEAUTY</span>
                  <span>HOME</span>
                  <span>ESSENTIALS</span>
                </div>
              </div>
            </div>

            <div className="featured-visual-caption">
              <span>
                <Layers size={11} /> DESIGN / ENGINEERING
              </span>
              <span>WEB EXPERIENCE</span>
            </div>
          </motion.div>

          <div className="featured-project-content">
            <div className="featured-project-status">
              <span className="status-dot" />
              PERSONAL PROJECT
            </div>

            <h3>
              Jidderhs
              <br />
              Heaven<span>.</span>
            </h3>

            <p className="featured-project-description">
              A modern ecommerce experience designed to bring fashion, beauty and
              everyday essentials into one digital storefront. Built with a
              focus on responsive design, product discovery and a scalable
              backend.
            </p>

            <div className="featured-project-tags">
              <span>Next.js</span>
              <span>JavaScript</span>
              <span>Supabase</span>
              <span>CSS</span>
            </div>

            <div className="featured-project-highlights">
              <div>
                <span>01</span>
                <p>Responsive storefront and product browsing.</p>
              </div>
              <div>
                <span>02</span>
                <p>Supabase-powered product and order data.</p>
              </div>
              <div>
                <span>03</span>
                <p>Admin dashboard direction and commerce workflow.</p>
              </div>
            </div>

            <div className="featured-project-actions">
              <a
                href="https://github.com/Pk-249/Io"
                target="_blank"
                rel="noopener noreferrer"
                className="featured-project-primary"
              >
                <span>VIEW SOURCE</span>
                <ArrowUpRight size={15} />
              </a>

              <a
                href="https://github.com/Pk-249"
                target="_blank"
                rel="noopener noreferrer"
                className="featured-project-secondary"
              >
                <span>MORE PROJECTS</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="featured-project-foot">
              <span>ECOMMERCE / WEB</span>
              <span>2026</span>
            </div>
          </div>
        </article>
      </section>
    </ViewportReveal>
  );
}
