import { Link } from "react-router-dom";
function Header(){
    return(
        <header className="header">
            <h2>Travel<span>Morocco</span></h2>
            <nav>
                <Link to='/'>Home</Link>
                <Link to='/About'>About</Link>
                <Link to='/Contact'>Contact</Link>
                <Link to='/Users'>Users</Link>
                <Link to='/Fetch'>Fetch</Link>
                <Link to='/Blog'>Blog</Link>
            </nav>
        </header>
    );
}
export default Header;