import "./Button.css";

const Button = ({ onClick, children, disabled = false, color = "blue" }) => {
  let btnClass = `btn btn-${color}`;
  if (disabled) btnClass = "btn btn-disabled";

  return (
    <button onClick={onClick} disabled={disabled} className={btnClass}>
      {children}
    </button>
  );
};

export default Button;