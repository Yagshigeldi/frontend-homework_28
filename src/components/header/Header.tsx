import { memo } from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-gray-400 shadow">
      <nav className="container mx-auto py-4">
        <ul className="flex gap-8 justify-center">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-xl font-bold transition ${
                  isActive
                    ? 'text-blue-600'
                    : 'text-black'
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/student"
              className={({ isActive }) =>
                `text-xl font-medium transition ${
                  isActive
                    ? 'text-blue-600'
                    : 'text-black'
                }`
              }
            >
              Student
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default memo(Header);
