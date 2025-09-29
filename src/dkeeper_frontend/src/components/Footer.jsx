import React from "react";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <p>Copyright ⓒ {year} AK Novus</p>
    </footer>
  );
}

export default Footer;
