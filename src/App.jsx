import React, { useState } from 'react';
import CardProduto from './components/CardProduto/CardProduto';
import * as S from './components/CardProduto/CardProduto.styles';

const PRODUTOS = [
  { id: 1, nome: "Macbook Pro M3 Max", preco: 24999.00 },
  { id: 2, nome: "iPhone 15 Pro Titanium", preco: 8999.00 },
  { id: 3, nome: "iPad Pro OLED 13'", preco: 12400.00 },
  { id: 4, nome: "Apple Watch Ultra 2", preco: 9200.00 }
];

export default function App() {
  const [carrinho, setCarrinho] = useState([]);

  const toggleItem = (prod) => {
    setCarrinho(prev => 
      prev.find(i => i.id === prod.id) 
        ? prev.filter(i => i.id !== prod.id) 
        : [...prev, prod]
    );
  };

  return (
    <S.PaginaContainer>
      <S.Header>
        <S.Logo>CARD PRODUTO</S.Logo>
        
        <S.CarrinhoContainer>
          <S.IconeCarrinho>
            <span>🛒</span>
            <S.ContadorItens>{carrinho.length}</S.ContadorItens>
          </S.IconeCarrinho>

          <S.DropdownCarrinho>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Meu Carrinho</h3>
            {carrinho.length === 0 ? (
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Vazio...</p>
            ) : (
              <>
                {carrinho.map(item => (
                  <S.ItemCarrinho key={item.id}>
                    <span>{item.nome}</span>
                    <button onClick={() => toggleItem(item)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>❌</button>
                  </S.ItemCarrinho>
                ))}
                <S.BotaoFinalizar>Finalizar Compra</S.BotaoFinalizar>
              </>
            )}
          </S.DropdownCarrinho>
        </S.CarrinhoContainer>
      </S.Header>

      <S.GridProdutos>
        {PRODUTOS.map(p => (
          <CardProduto 
            key={p.id} 
            produto={p} 
            noCarrinho={carrinho.some(i => i.id === p.id)} 
            onAlternar={toggleItem} 
          />
        ))}
      </S.GridProdutos>
    </S.PaginaContainer>
  );
}