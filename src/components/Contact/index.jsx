import "./index.css";
import { BsStars } from "react-icons/bs";

const Contact = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name: e.target.name.value,
      mobile: e.target.mobile.value,
      email: e.target.email.value,
      grade: e.target.grade.value,
    };

    await fetch(
      "https://script.google.com/macros/s/AKfycbwJljK2NBuyP_z83pdoHJ1V6nACk4Dtyc8Gkf0vBgX3R2mMPZ-ym9WttkQzUYCPzq97/exec",
      {
        method: "POST",

        mode: "no-cors",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(data),
      },
    );

    alert("Form Submitted");
  };
  return (
    <section className="contact">
      <div className="contact-left">
        <div>
          <BsStars className="stars"/>
        </div>
        <h1>
          What Would You
          <br />
          Like to Know About
          <br />
          Our School?
        </h1>

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full name" />

          <input type="text" name="mobile" placeholder="Mobile number" />

          <input type="email" name="email" placeholder="Email" />

          <select name="grade">
            <option value="">Grade</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>

          <button type="submit">Submit</button>
        </form>
      </div>

      <div className="contact-right">
        <img src="/contact.jpg" alt="contact-mage" />
      </div>
    </section>
  );
};

export default Contact;
