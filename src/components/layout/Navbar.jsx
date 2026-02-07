import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className="flex gap-10 text-accent-purple hover:text-primary-glow">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/search">Search</Link>
        <Link to="/game/1">Game</Link>
      </nav>
    </>
  );
}
