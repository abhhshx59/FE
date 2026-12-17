import "./txtbox.css";

export default function InputField({ type = "text", placeholder, value, onChange }) {
  return (
    <input
      className="text-box"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
}