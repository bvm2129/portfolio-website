import {Link} from 'react-router-dom'
import { GoHome } from "react-icons/go"
import { ImAddressBook } from "react-icons/im";
import { MdLocalPhone } from "react-icons/md";
import './index.css'
import { useContext } from 'react';
import ToggleContext from '../../context/ToggleContext';
import { FaRegMoon, FaRegSun } from 'react-icons/fa';

const Header = () => {
    const {mode, toggleMode} = useContext(ToggleContext)
    return (
        <>
            <div className={mode ? "main-container text-menu light-main-container": "main-container text-menu dark-main-container"}>
                <div className="left-side">
                    <Link to="/" className={mode ? 'nav-link light-nav-link' : 'nav-link dark-nav-link'}>Home</Link>
                </div>
                <div className="right-side">
                    <ul>
                        <li>
                            <Link className={mode ? 'nav-link light-nav-link' : 'nav-link dark-nav-link'} to="/about">About</Link>
                        </li>
                        <li>
                            <Link className={mode ? 'nav-link light-nav-link' : 'nav-link dark-nav-link'} to="/contact">Contact</Link>
                        </li>
                        <li>
                            <button onClick={toggleMode} aria-label="Toggle theme" style={{backgroundColor: "transparent", border: 0}}>
                                {mode ? (
                                    <FaRegMoon size={20} color="#333" /> // Display moon icon for light mode
                                ) : (
                                    <FaRegSun size={20} color="#f0e8bc" /> // Display sun icon for dark mode
                                )}
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
            <div className={mode ? "main-container icon-menu light-main-container": "main-container icon-menu dark-main-container"}>
                <div className="left-side">
                    <Link to="/" className={mode ? 'nav-link light-nav-link' : 'nav-link dark-nav-link'}><GoHome size={30}/></Link>
                </div>
                <div className="right-side">
                    <ul style={{listStyle: "none"}}>
                        <li>
                            <Link to="/about" className={mode ? 'nav-link light-nav-link' : 'nav-link dark-nav-link'}><ImAddressBook size={20}/></Link>
                        </li>
                        <li>
                            <Link to="/contact" className={mode ? 'nav-link light-nav-link' : 'nav-link dark-nav-link'}><MdLocalPhone size={20}/></Link>
                        </li>
                        <li>
                            <button onClick={toggleMode} aria-label="Toggle theme" style={{backgroundColor: "transparent", border: 0}}>
                                {mode ? (
                                    <FaRegMoon size={20} color="#333" /> // Display moon icon for light mode
                                ) : (
                                    <FaRegSun size={20} color="#FFD700" /> // Display sun icon for dark mode
                                )}
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Header
