import { memo } from 'react';
import { useRoutes } from 'react-router-dom';
import Home from './pages/home/Home';
import Student from './pages/student/Student';
import Header from './components/header/Header';

const App = () => {
  return (
    <div>
      <Header/>
      {
        useRoutes([
          {path: "/", element: <Home/>},
          {path: "/student", element: <Student/>}
        ])
      }
    </div>
  );
};

export default memo(App);
