import { Link } from "react-router-dom"

const AppBar = () => {
  return (
    <nav>
      <h1 style={
        {fontFamily: 'Georgia, Times New Roman, Times, serif', 
        fontSize: '3rem', 
        fontWeight: 'bold',
        color: 'aquamarine',
        textShadow: '4px 4px 8px #000000'
        }}>Hôtel Tōtsuki</h1>
      <Link to="/">Accueil</Link> |{" "}
      <Link to="/contact">Contact</Link> |{" "}
      <Link to="/services">Services</Link>
    </nav>
  )
}

export default AppBar