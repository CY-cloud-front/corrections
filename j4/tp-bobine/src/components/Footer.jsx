import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        Données : <a href="https://ghibliapi.vercel.app/">Studio Ghibli API</a>. Affiches :{' '}
        <a href="https://www.themoviedb.org/">The Movie Database</a>. Les films sont la propriété
        du Studio Ghibli.
      </p>
    </footer>
  )
}
