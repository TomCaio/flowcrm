const menuItems = ["Dashboard", "Clientes", "Vendas", "Tarefas", "Relatórios", "Financeiro", "Usuários", "Configurações"];

export function Sidebar() {
  return (
    <aside className="min-h-screen w-64 border-r border-slate-800 bg-gray-950 p-6 text-white">
      <h1 className="mb-10 text-2xl font-bold">FlowCRM Pro</h1>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item}
            className="w-full rounded-xl px-4 py-3 text-left text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}