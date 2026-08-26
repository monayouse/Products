import React from "react";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  ArrowRightIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow"></div>

      <div className="container footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span>SHOP</span>
            <span className="logo-dot">.</span>
          </div>

          <p>
            Discover amazing products, explore new categories,
            and find everything you need in one place.
          </p>

          <div className="footer-social">
            <a href="#">f</a>
            <a href="#">𝕏</a>
            <a href="#">in</a>
            <a href="#">◎</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Explore</h3>

          <a href="#">Home</a>
          <a href="#">Categories</a>
          <a href="#">Products</a>
          <a href="#">Offers</a>
        </div>

        {/* Support */}
        <div className="footer-column">
          <h3>Support</h3>

          <a href="#">About Us</a>
          <a href="#">Contact Us</a>
          <a href="#">FAQ</a>
          <a href="#">Privacy Policy</a>
        </div>

        {/* Contact */}
        <div className="footer-column contact-column">
          <h3>Get In Touch</h3>

          <div className="contact-item">
            <MapPinIcon />
            <span>Cairo, Egypt</span>
          </div>

          <div className="contact-item">
            <PhoneIcon />
            <span>+20 123 456 789</span>
          </div>

          <div className="contact-item">
            <EnvelopeIcon />
            <span>hello@shop.com</span>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="container">
        <div className="newsletter">
          <div>
            <span className="newsletter-label">STAY UPDATED</span>
            <h2>Get the latest products & offers.</h2>
          </div>

          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
            />

            <button>
              Subscribe
              <ArrowRightIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>
            © 2026 Shop. All rights reserved.
          </p>

          <p className="made-with">
            Made with
            <HeartIcon />
            in Egypt
          </p>
        </div>
      </div>
    </footer>
  );
}