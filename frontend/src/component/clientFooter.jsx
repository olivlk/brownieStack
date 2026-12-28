import '../styles/components/clientFooter.css'
import '../styles/components/clientFooter.css'
import { FaInstagram } from 'react-icons/fa'

function ClientFooter() {
  return (
    <footer className="client-footer">
      <span>&lt;</span><span className="span-brownie">brownie</span><span className='span-stack'>Stack</span><span>/&gt;</span>
      <h5>Com a brownieStack você não precisa treinar a sua vontade de doce </h5>
      <p className="p-footer">© 2026. Todos os direitos reservados. </p>
      <div>
        <a
          href="https://www.instagram.com/3ds_ams/"
          target="_blank"
          rel="noreferrer"
          className="footer-insta"
          aria-label="Instagram da brownieStack"
        >
          <FaInstagram color="#d3bdab" size={30} />
        </a>
      </div>
    </footer>
  )
}

export default ClientFooter

