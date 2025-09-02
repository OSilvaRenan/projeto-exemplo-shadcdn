'use client'
import MenuLateral from "./MenuLateral";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { dadosMock, DadosCadastro, ItemMenu, itensPorCategoria } from "./dados";
import Form from "./Form";
import { useState } from "react";
import TableItem from "./TableItem";

export default function SistemaPage() {
  const [buscaMenu, setBuscaMenu] = useState("");
  const [grupoFiltroMenu, setGrupoFiltroMenu] = useState<string | null>(null);
  const [itemSelecionado, setItemSelecionado] = useState<ItemMenu | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [dadoSelecionado, setDadoSelecionado] = useState<DadosCadastro | null>(null);

  const menuItens = dadosMock.filter((item) => {
    const matchBusca = item.nome.toLowerCase().includes(buscaMenu.toLowerCase());
    const matchGrupo = !grupoFiltroMenu || item.grupo === grupoFiltroMenu;
    return matchBusca && matchGrupo;
  });

  const data: DadosCadastro[] = itemSelecionado ? itensPorCategoria[itemSelecionado.nome] : [];

  const handleSalvar = (novoDado: DadosCadastro) => {
    if (!itemSelecionado) return;

    const categoria = itemSelecionado.nome;
    const lista = itensPorCategoria[categoria];
    const existenteIndex = lista.findIndex((e) => e.cod === novoDado.cod);

    if (existenteIndex >= 0) {
      lista[existenteIndex] = novoDado;
    } else {
      lista.push(novoDado);
    }

    setIsOpen(false);
    setDadoSelecionado(null);
  };

  const abrirNovo = () => {
    setDadoSelecionado(null);
    setIsOpen(true);
  };

  const abrirEdicao = (dado: DadosCadastro) => {
    setDadoSelecionado(dado);
    setIsOpen(true);
  };

  return (
    <div className="flex h-screen bg-zinc-900 text-white">
      <MenuLateral
        buscaMenu={buscaMenu}
        setBuscaMenu={setBuscaMenu}
        grupoFiltroMenu={grupoFiltroMenu}
        setGrupoFiltroMenu={setGrupoFiltroMenu}
        menuItens={menuItens}
        setItemSelecionado={setItemSelecionado}
        itemSelecionado={itemSelecionado}
      />

      <div className="flex-1 p-6 overflow-y-auto">
        <h2 className="text-xl font-medium mb-4">
          {itemSelecionado ? itemSelecionado.nome : "Selecione um Cadastro"}
        </h2>
        {itemSelecionado && (
          <TableItem
            data={data}
            onAddClick={abrirNovo}
            onEditClick={abrirEdicao}
          />
        )}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent forceMount className="max-w-4xl w-full">
          <DialogTitle>
            {dadoSelecionado ? "Editar" : "Novo"}
          </DialogTitle>
          <Form item={dadoSelecionado!} onSubmit={handleSalvar} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
