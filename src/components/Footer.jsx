export default function Footer() {
  return (
    <footer className="mt-24 border-t border-black/5">
      <div className="max-w-6xl mx-auto px-6 py-10 text-sm text-black/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} mohd naveed. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <a href="https://wa.me/918341626986?text=Hi%20Naveed%2C%20I%27d%20like%20to%20discuss%20a%20project" target="_blank" rel="noreferrer" className="hover:text-[#1d1d1f]">WhatsApp</a>
          <a href="https://instagram.com/naveedx7" target="_blank" rel="noreferrer" className="hover:text-[#1d1d1f]">Instagram</a>
          <a href="mailto:mhdnaveed18" className="hover:text-[#1d1d1f]">Email</a>
        </div>
      </div>
    </footer>
  )
}
