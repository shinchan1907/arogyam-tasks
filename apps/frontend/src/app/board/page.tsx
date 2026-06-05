import dynamic from 'next/dynamic';

const Board = dynamic(() => import('@/components/Board'), { ssr: false });

export default function BoardPage() {
  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">Campaign Board</h1>
          <p className="text-white/60 text-sm">Drag and drop tasks across stages. Click arrows to initiate a handoff.</p>
        </div>
        <button className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 border border-white/10">
          + New Task
        </button>
      </div>
      <Board />
    </div>
  );
}
