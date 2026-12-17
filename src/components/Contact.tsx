import { useState } from "react";

const Contact = () => {
  const [isCopied, setCopied] = useState(false)
  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    event.preventDefault();
    navigator.clipboard.writeText("cameaann@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section id="contact">
      <h1>Contacts</h1>
      <div className="contacts">
        <p>Feel free to contact me:</p>
        <ul className="contacts">
          <li>
            <a
              href="https://www.linkedin.com/in/anna-shestakova-30b5a67/"
              target="blank"
            >
              {/* <figure className="contact-icon"> */}
                <i className="fa-brands fa-linkedin contact-icon"></i>
              {/* </figure> */}
            </a>
          </li>
          <li className="email">
            <a href="mailto:cameaann@gmail.com">cameaann@gmail.com</a>
            <i onClick={handleClick} className={isCopied ? "fa-solid fa-check" : "fa-regular fa-copy"} title="Copy email"></i>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Contact;
