import { useState } from 'react';


const fetchUsuarios = async (nome) => {
  await new Promise((r) => setTimeout(r, 2500));

  return [
    { id: 1, nome: `${nome} Silva` },
    { id: 2, nome: `${nome} Santos` }
  ];
};

export function useBuscadorUsuarios() {
  const [busca, setBusca] = useState('');
  const [usuarios, setUsuarios] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const executarBusca = async (e) => {
    e.preventDefault();

    if (busca.trim() === '') return;

    try {
      setIsLoading(true);

      const resultados = await fetchUsuarios(busca);

      setUsuarios(resultados);
    } catch (erro) {
      console.error('Erro ao buscar usuários:', erro);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    busca,
    setBusca,
    usuarios,
    isLoading,
    executarBusca
  };
}