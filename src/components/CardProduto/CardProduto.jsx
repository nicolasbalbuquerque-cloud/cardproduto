import React from 'react';
import * as S from './CardProduto.styles';

// ⚠️ REQUISITO: Interface CardProduto
export default function CardProduto({ produto, noCarrinho, onAlternar }) {
  return (
    <S.CardContainer>
      <div style={{ background: '#0f172a', height: '180px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '3rem' }}>
        📦
      </div>
      <S.NomeProduto>{produto.nome}</S.NomeProduto>
      <S.PrecoProduto>{produto.preco.toFixed(2)}</S.PrecoProduto>
      
      <S.BotaoCarrinho adicionado={noCarrinho} onClick={() => onAlternar(produto)}>
        {noCarrinho ? '✓ No Carrinho' : 'Adicionar ao Carrinho'}
      </S.BotaoCarrinho>
    </S.CardContainer>
  );
}