import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { socials } from "#constants";
import { WindowControls } from "#components";

const Contact = () => {
  return (
    <>
      <div id="window-header">
        <WindowControls target="contact" />
        <h2>Contact Me</h2>
      </div>

      <div className="p-5 space-y-5">
        <img src="/images/ashish.jpg" alt="Ashish" className="w-20 rounded-full" />

        <h3>Let's Connect</h3>
        <p>Got an idea? A bug to squash? Or just wanna talk tech? I'm in.</p>

        <div className="space-y-1 text-sm">
          <p>
            <span className="font-semibold">Email:</span>{" "}
            <a href="mailto:ashishkum0807@gmail.com" className="text-blue-600 hover:underline">
              ashishkum0807@gmail.com
            </a>
          </p>

          <p>
            <span className="font-semibold">Phone:</span>{" "}
            <a href="tel:+916296650821" className="text-blue-600 hover:underline">
              +91&nbsp;62966&nbsp;50821
            </a>
          </p>
        </div>

        <ul>
          {socials.map(({ id, bg, link, icon, text }) => (
            <li key={id} style={{ backgroundColor: bg }}>
              <a href={link} target="_blank" rel="noopener noreferrer" title={text} >
                <img src={icon} alt={text} className="size-5" />
                <p>{text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
