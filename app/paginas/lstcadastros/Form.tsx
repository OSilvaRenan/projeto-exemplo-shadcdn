// FormularioEditora.tsx
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { DadosCadastro } from "./dados";

type Props = {
  item?: DadosCadastro;
  onSubmit: (dados: DadosCadastro) => void;
};

export default function Form({ item, onSubmit }: Props) {
  const [cod, setCod] = useState<number>(0);
  const [name, setName] = useState("");
  const [grupo, setGrupo] = useState("");

  useEffect(() => {
    if (item) {
      setCod(item.cod);
      setName(item.name);
      setGrupo(item.grupo);
    } else {
      setCod(Date.now()); // ou lógica melhor de ID
      setName("");
      setGrupo("");
    }
  }, [item]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ cod, name, grupo });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-4">
      <div>
        <Label htmlFor="name">Nome</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <Label htmlFor="grupo">Grupo</Label>
        <Input
          id="grupo"
          value={grupo}
          onChange={(e) => setGrupo(e.target.value)}
          required
        />
      </div>
      <DialogFooter>
        <Button type="submit">Salvar</Button>
      </DialogFooter>
    </form>
  );
}
