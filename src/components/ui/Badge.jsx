export const Badge = ({ text }) => {
  if (!text) return null;
  return (
    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-lg">
      {text}
    </span>
  );
};