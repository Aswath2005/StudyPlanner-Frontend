'use client'

import { motion } from 'framer-motion'

export const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-8 h-8">
        <motion.svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          whileHover={{ rotate: 5 }}
        >
          <path
            d="M6 10C6 7.79086 7.79086 6 10 6H22C24.2091 6 26 7.79086 26 10V22C26 24.2091 24.2091 26 22 26H10C7.79086 26 6 24.2091 6 22V10Z"
            className="fill-primary"
            fillOpacity="0.2"
          />
          <path
            d="M10 6V26M22 6V26"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-primary"
          />
          <path
            d="M6 10H26M6 22H26"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-primary"
          />
          <circle cx="16" cy="16" r="3" className="fill-primary" />
        </motion.svg>
      </div>
      <span className="font-bold text-xl tracking-tight">
        Study<span className="text-primary">Flow</span>
      </span>
    </div>
  )
}
