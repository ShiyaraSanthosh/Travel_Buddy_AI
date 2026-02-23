export default function Logs({ logs }) {
  if (!logs) return null;
  return (
    <div className="mt-8 bg-slate-900 rounded-xl p-6 shadow-lg max-w-4xl mx-auto text-green-400 font-mono text-xs overflow-auto max-h-96">
      <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
        <span>Verbose Logs</span>
      </h3>
      <pre className="whitespace-pre-wrap leading-relaxed">{logs}</pre>
    </div>
  );
}
