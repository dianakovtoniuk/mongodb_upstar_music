import React from 'react';
import Header from './Header';

interface HomeProps {
  children?: React.ReactNode;
}

const Home = ({ children }: HomeProps) => {
  return (
    <div className="container">
      <Header />
      {children}
    </div>
  );
};

export default Home;
