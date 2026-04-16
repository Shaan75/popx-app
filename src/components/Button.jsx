export default function Button({ text, onClick, variant = "primary" }) {
  const base = "w-full py-3 rounded-lg font-semibold";

  const styles = {
    primary:
      "bg-gradient-to-r from-purple-600 to-indigo-500 text-white",
    secondary: "bg-purple-200 text-black",
    disabled: "bg-gray-300 text-white",
  };

  return (
    <button onClick={onClick} className={`${base} ${styles[variant]}`}>
      {text}
    </button>
  );
}