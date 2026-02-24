import logo from '../assets/logo.png'
import { FaLinkedin, FaGithub, FaTwitterSquare, FaInstagram } from 'react-icons/fa'

const Navbar = () => {
  return (
    <nav className="mb-20 flex items-center justify-between py-6">
      <div className="flex flex-shrink-0 items-center">
        <img className="mx-2 w-18" src={logo} alt="logo" />
      </div>
      <div className="m-3 flex items-center justify-center gap-4 text-2xl">
        <a
          href="https://www.linkedin.com/in/vanshika-ramchandani-a46196292/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-400 transition"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://github.com/vanshika-ramchandani"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cyan-400 transition"
        >
          <FaGithub />
        </a>
      </div>
    </nav>
  )
}

export default Navbar
