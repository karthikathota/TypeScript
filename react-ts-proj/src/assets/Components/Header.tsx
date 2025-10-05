import React from "react";

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header
      style={{
        backgroundColor: "#f5f5f5",
        padding: "1rem",
        textAlign: "center",
      }}
    >
      <h1>{title}</h1>
    </header>
  );
};

export default Header;
