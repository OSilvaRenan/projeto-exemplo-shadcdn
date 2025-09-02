import { Input } from "@/components/ui/input";
import { ItemMenu } from "./dados";


interface Props {
  buscaMenu: string;
  setBuscaMenu: (value: string) => void;
  grupoFiltroMenu: string | null;
  setGrupoFiltroMenu: (value: string | null) => void;
  menuItens: ItemMenu[];
  setItemSelecionado: (item: ItemMenu) => void;
  itemSelecionado: ItemMenu | null;
}

const gruposFiltro = ["Produtos", "Clientes", "Geral"];

export default function MenuLateral({
  buscaMenu,
  setBuscaMenu,
  grupoFiltroMenu,
  setGrupoFiltroMenu,
  menuItens,
  setItemSelecionado,
  itemSelecionado,
}: Props) {
  return (
    <div className="w-1/3 border-r border-zinc-700 p-6 overflow-y-auto">
      <h2 className="text-xl font-medium mb-4">Cadastros</h2>
      <Input
        placeholder="Pesquisar Cadastros"
        value={buscaMenu}
        onChange={(e) => setBuscaMenu(e.target.value)}
        className="bg-zinc-800 text-white placeholder-gray-400"
      />
      <div className="flex flex-wrap gap-2 items-center mt-4 mb-4 text-sm text-gray-300">
        <button
          className={`bg-zinc-800 px-3 py-1 rounded ${grupoFiltroMenu === null ? "ring-2 ring-blue-600" : ""}`}
          onClick={() => setGrupoFiltroMenu(null)}
        >
          Todos
        </button>
        {gruposFiltro.map((grupo) => (
          <button
            key={grupo}
            className={`bg-zinc-800 px-3 py-1 rounded ${grupoFiltroMenu === grupo ? "ring-2 ring-blue-600" : ""}`}
            onClick={() => setGrupoFiltroMenu(grupo)}
          >
            {grupo}
          </button>
        ))}
      </div>
      <ul className="border-1 rounded-md">
        {menuItens.map((item) => (
          <li
            key={item.id}
            onClick={() => setItemSelecionado(item)}
            className={`p-4 cursor-pointer hover:bg-zinc-800 border-b border-zinc-700 ${
              itemSelecionado?.id === item.id ? "bg-zinc-800" : ""
            }`}
          >
            <div className="text-white font-medium">{item.nome}</div>
            <div className="text-gray-400 text-sm">{item.descricao} · {item.grupo}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
