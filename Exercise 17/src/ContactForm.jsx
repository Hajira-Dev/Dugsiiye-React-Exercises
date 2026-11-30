import useForm from "./useForm";

const rowStyle = { marginBottom: "16px" };
const labelStyle = { display: "block", marginBottom: "4px" };

const ContactForm = () => {
  const { fields, onFieldChange } = useForm({
    fullName: "",
    mail: "",
    phone: "",
    note: "",
  });

  const onSend = (event) => {
    event.preventDefault();
    console.log("Submitted Data:", fields);
    // Handle submission here (e.g., send data to a server)
  };

  return (
    <form onSubmit={onSend}>
      <div style={rowStyle}>
        <label style={labelStyle}>
          Name:
          <input
            type="text"
            name="fullName"
            value={fields.fullName}
            onChange={onFieldChange}
            required
          />
        </label>
      </div>
      <div style={rowStyle}>
        <label style={labelStyle}>
          Email:
          <input
            type="email"
            name="mail"
            value={fields.mail}
            onChange={onFieldChange}
            required
          />
        </label>
      </div>
      <div style={rowStyle}>
        <label style={labelStyle}>
          Phone Number:
          <input
            type="tel"
            name="phone"
            value={fields.phone}
            onChange={onFieldChange}
            required
          />
        </label>
      </div>
      <div style={rowStyle}>
        <label style={labelStyle}>
          Message:
          <textarea
            name="note"
            value={fields.note}
            onChange={onFieldChange}
            required
          />
        </label>
      </div>
      <button type="submit">Send</button>
    </form>
  );
};

export default ContactForm;
