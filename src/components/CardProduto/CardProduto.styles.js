import styled from 'styled-components';

export const PaginaContainer = styled.div`
  min-height: 100vh;
  background-color: #020617; /* Fundo Deep Dark */
  color: #f8fafc;
  font-family: 'Inter', sans-serif;
`;

export const Header = styled.header`
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 20px 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const Logo = styled.h1`
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -1px;
  background: linear-gradient(90deg, #a855f7, #22d3ee);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
  text-transform: uppercase;
`;

export const CarrinhoContainer = styled.div`
  position: relative;
  cursor: pointer;
`;

export const IconeCarrinho = styled.div`
  background: rgba(255, 255, 255, 0.05);
  padding: 10px 20px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: #a855f7;
  }
`;

export const ContadorItens = styled.span`
  background: #a855f7;
  color: white;
  font-size: 0.7rem;
  font-weight: bold;
  height: 20px;
  width: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
`;

export const DropdownCarrinho = styled.div`
  position: absolute;
  top: calc(100% + 15px);
  right: 0;
  width: 350px;
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.4);
  display: none;
  flex-direction: column;
  gap: 15px;

  ${CarrinhoContainer}:hover & {
    display: flex;
  }
`;

export const GridProdutos = styled.main`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  padding: 60px;
  max-width: 1300px;
  margin: 0 auto;
`;

/* ESTILOS DO CARD PRODUTO */
export const CardContainer = styled.div`
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  padding: 30px;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: flex;
  flex-direction: column;
  gap: 20px;

  &:hover {
    transform: translateY(-10px);
    background: rgba(30, 41, 59, 0.8);
    border-color: rgba(168, 85, 247, 0.4);
    box-shadow: 0 20px 30px rgba(0,0,0,0.3);
  }
`;

export const NomeProduto = styled.h2`
  font-size: 1.4rem;
  font-weight: 600;
  color: #f1f5f9;
  margin: 0;
`;

export const PrecoProduto = styled.div`
  font-size: 1.8rem;
  font-weight: 800;
  color: #fff;
  &::before {
    content: 'R$ ';
    font-size: 1rem;
    color: #94a3b8;
  }
`;

export const BotaoCarrinho = styled.button`
  border: none;
  border-radius: 14px;
  padding: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  
  background: ${props => props.adicionado 
    ? 'rgba(25, 135, 84, 0.2)' 
    : 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)'};
  
  color: ${props => props.adicionado ? '#4ade80' : '#fff'};
  border: 1px solid ${props => props.adicionado ? '#198754' : 'transparent'};

  &:hover {
    transform: scale(1.02);
    filter: brightness(1.1);
  }
`;

export const ItemCarrinho = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-radius: 10px;
  background: rgba(255,255,255,0.03);
`;

export const BotaoFinalizar = styled.button`
  background: #22d3ee;
  color: #020617;
  border: none;
  padding: 15px;
  border-radius: 12px;
  font-weight: 800;
  cursor: pointer;
  margin-top: 10px;
  &:hover { background: #06b6d4; }
`;