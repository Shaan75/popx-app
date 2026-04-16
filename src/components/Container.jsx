export default function Container({ children }) {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      <div className="w-[375px] h-[812px] bg-white shadow-xl rounded-2xl p-6 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}