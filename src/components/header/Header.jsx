import './Header.css'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
<header>
            <Link className='logo' to={'/gym'}>TopFlex
            </Link>
            <nav>
                <ul>
                    <li>
                        <Link className='links'>Item
                        </Link>
                    </li>

                    <li>
                        <Link className='links'>Style
                        </Link>
                    </li>
                    <li>
                        <Link className='links'>Store
                        </Link>
                    </li>
                    <li>
                        <Link className='links'>About
                        </Link>
                    </li>

                </ul>
            </nav>
            <button className='btn'> Login in</button>

        </header>   
         )
}

export default Header
