export const Stars = ({ r }) => {
  return (
    <div className="flex text-yellow-400 text-sm">
      {[...Array(5)].map((_, i) => (
        <span key={i}>{i < Math.round(r) ? "★" : "☆"}</span>
      ))}
    </div>
  );
};