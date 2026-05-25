export const NotFoundPage = () => {
  const { setPage } = useApp();
  return (
    <div className="min-h-screen flex items-center justify-center text-center px-4">
      <div>
        <span className="text-9xl block mb-6">🌿</span>
        <h1 className="text-8xl font-black text-green-600 mb-4">404</h1>
        <h2 className="text-3xl font-black text-gray-800 mb-3">Page Not Found</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like this page has gone off the farm! Let's get you back to fresh territory.</p>
        <button onClick={() => setPage("home")} className="bg-green-600 text-white font-bold px-8 py-3 rounded-2xl hover:bg-green-700 transition-colors text-lg">Back to Home</button>
      </div>
    </div>
  );
};