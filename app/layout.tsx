import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Interview Feedback Aggregator — Detect Bias, Improve Hiring',
  description: 'Aggregate technical interview feedback across hiring teams to identify bias patterns and improve your hiring process. Built for engineering managers and talent acquisition teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="94ba0d7d-f1fd-4d3b-8202-256fa65fe6a0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
