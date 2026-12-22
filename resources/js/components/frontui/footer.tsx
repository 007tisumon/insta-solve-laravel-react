import { Headphones, Sparkles } from 'lucide-react';
import { categories} from "@/data/instasolve";
import React from 'react'

const Footer = () => {
  return (
      <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
              <div>
                  <div className="flex items-center gap-2 text-xl font-bold text-white">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-blue-600">
                          <Sparkles className="size-5" />
                      </span>{" "}
                      insta
                      <span className="text-blue-400">Solve</span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-400">
                      Professional home services, managed across Dhaka.
                  </p>
              </div>
              <div>
                  <h3 className="font-semibold text-white">Services</h3>
                  <div className="mt-4 grid gap-3 text-sm">
                      {categories.slice(0, 4).map((item) => (
                          <a key={item.id} href="#services">
                              {item.name}
                          </a>
                      ))}
                  </div>
              </div>
              <div>
                  <h3 className="font-semibold text-white">Company</h3>
                  <div className="mt-4 grid gap-3 text-sm">
                      <a href="#about">About us</a>
                      <a href="#how-it-works">How it works</a>
                      <a href="#faq">FAQ</a>
                  </div>
              </div>
              <div>
                  <h3 className="font-semibold text-white">Support</h3>
                  <div className="mt-4 grid gap-3 text-sm">
                      <span className="flex items-center gap-2">
                          <Headphones className="size-4" /> +880 9600-100100
                      </span>
                      <span>support@instasolve.com</span>
                  </div>
              </div>
          </div>
          <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
              © 2026 instaSolve. All rights reserved.
          </div>
      </footer>
  );
}

export default Footer