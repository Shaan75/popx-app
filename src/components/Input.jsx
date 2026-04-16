export default function Input({ label, placeholder, type = "text" }) {
  return (
    <div className="mb-4">
      <label className="text-sm text-purple-600 font-medium">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
    </div>
  );
}