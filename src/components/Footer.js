import React from "react";

const Footer = () => {
  return (
    <footer className="mb-0 text-center" style={{ border: "0.3px  black", paddingTop: "4rem" }}>
      <div className="d-flex align-items-center justify-content-center pb-5">
        <div className="col-md-6">
          <h1 className="mb-3 mb-md-0">
            Made with ❤️ by Kajal Thakur
            <a href="https://technoboot.co/">
              <img
                src="https://p15e3a.n3cdn1.secureserver.net/wp-content/uploads/2023/07/logo11-1.png?time=1720672318"
                alt="Technoboot Logo"
                style={{ height: "55px", width: "150px", marginLeft: "1rem" }}
              />
            </a>
          </h1>
        </div>
      </div>
    </footer>
  );
};

export default Footer;