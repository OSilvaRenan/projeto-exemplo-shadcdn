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
    <div className="w-1/3 border-r p-6 overflow-y-auto">
      <h2 className="text-xl font-medium mb-4">Cadastros</h2>
      <Input
        placeholder="Pesquisar Cadastros"
        value={buscaMenu}
        onChange={(e) => setBuscaMenu(e.target.value)}

      />
      <div className="flex flex-wrap gap-2 items-center mt-4 mb-4 text-sm ">
        <button
          className={`hover:bg-muted px-3 py-1 rounded ${grupoFiltroMenu === null ? "ring-2 ring-primary" : ""}`}
          onClick={() => setGrupoFiltroMenu(null)}
        >
          Todos
        </button>
        {gruposFiltro.map((grupo) => (
          <button
            key={grupo}
            className={`px-3 py-1 cursor-pointer hover:bg-muted rounded ${grupoFiltroMenu === grupo ? "ring-2 ring-primary" : ""}`}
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
            className={`p-4 cursor-pointer border-b relative ${itemSelecionado?.id === item.id
                ? "ring-2 ring-primary z-10"
                : "hover:bg-muted z-0"
              }`}
          >
            <div>{item.nome}</div>
            <div className="text-accent-foreground text-sm">
              {item.descricao} · {item.grupo}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
