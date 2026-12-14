import React from 'react';
import GoogleMapReact from 'google-map-react';
import { useNavigate } from 'react-router-dom'; // ✅ Import fundamental
import { FaArrowLeft } from 'react-icons/fa';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaEnvelope, FaPaperPlane, FaRobot } from 'react-icons/fa6';

import logo_mover_catavento from './assets/logos/logo_2_site_mover_catavento.webp';

// ✅ 1. Definimos o estilo do Pino (Marker)
// Adicionamos as props lat e lng para o Typescript não reclamar
interface MarkerProps {
  text: string;
  lat: number;
  lng: number;
}

// ✅ 1. Definimos o estilo do Pino (Marker) - Agora com Hover!
interface MarkerProps {
  text: string;
  lat: number;
  lng: number;
}

// ✅ 1. Marker com Suporte a Clique (Mobile) e Hover (PC)
const Marker: React.FC<MarkerProps> = ({ text }) => {
  const [show, setShow] = React.useState(false);

  return (
    <div 
      className="group relative" 
      style={{ transform: 'translate(-50%, -50%)', cursor: 'pointer', zIndex: show ? 100 : 1 }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onClick={() => setShow(!show)} // 👈 Clique para abrir/fechar no celular
    >
      
      {/* 📍 O "ALFINETE" */}
      <div className={`text-2xl transition-transform duration-300 ${show ? 'scale-125' : 'scale-100'}`}>
        📍
      </div>

      {/* 🏷️ O BALÃO (Aparece se 'show' for true) */}
      <div className={`
        absolute bottom-full left-1/2 -translate-x-1/2 mb-2
        transition-all duration-300 transform
        ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}
        z-50
      `}>
        <div style={{
          color: 'white', 
          background: '#8B3035', 
          padding: '6px 12px',
          borderRadius: '12px',
          fontWeight: 'bold',
          fontSize: '11px',
          boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
          position: 'relative',
          whiteSpace: 'nowrap'
        }}>
          {text}
          {/* Seta do Balão */}
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '0',
            height: '0',
            borderLeft: '6px solid transparent',
            borderRight: '6px solid transparent',
            borderTop: '6px solid #8B3035'
          }}></div>
        </div>
      </div>
    </div>
  );
};

const CozinhaSolidaria: React.FC = () => {
  const navigate = useNavigate();

  // ✅ BASE ÚNICA UNIFICADA (Alimenta o Mapa e a Lista de Contatos)
const cozinhas = [
  { id: 1, codigo: 'CS019018', nome: 'ARTC - Associação Recanto Tia Cecília', end: 'Rua Elza Dalmolin Astolfi, 173 - Jardim Manchester', cidade: 'Sumaré - SP, 13178-383', tel: '(19) 99637-1476', lat: -22.8432, lng: -47.2315 },
  { id: 2, codigo: 'CS018340', nome: 'Benvinda de Jesus', end: 'Rua das Giestas, 362 - Vila Bela', cidade: 'São Paulo - SP, 03202-000', tel: '(11) 95497-9928', lat: -23.5861, lng: -46.5732 },
  { id: 3, codigo: 'CS018777', nome: 'Comunidade Cura', end: 'Rua Palmiro Novi, 297 - Residencial Ipiranga', cidade: 'Sumaré - SP, 13175-520', tel: '(19) 3832-1748', lat: -22.8465, lng: -47.2343 },
  { id: 4, codigo: 'CS015453', nome: 'Cozinha Assomary (Bauru sem Fome)', end: 'Rua Antônio Alcazar N5-153, 5153 - Mary Dota', cidade: 'Bauru - SP, 17048-150', tel: '(14) 99182-4446', lat: -22.3117, lng: -49.0234 },
  { id: 5, codigo: 'CS018522', nome: 'Cozinha da Infam', end: 'Praça Leonardo de Barros Carvalho / Praça Amadeu Lacerda, 807 - Vila Nhocuné', cidade: 'São Paulo - SP, 03563-110', tel: '(11) 2742-2163', lat: -23.5312, lng: -46.4862 },
  { id: 6, codigo: 'CS015425', nome: 'Cozinha do Filzão', end: 'Rua Dr. Rafael Parisi, 348 - Americanópolis', cidade: 'São Paulo - SP, 04411-000', tel: '(11) 95917-1637', lat: -23.6668, lng: -46.6433 },
  { id: 7, codigo: 'CS015938', nome: 'Cozinha Experimental Lia Esperança', end: "Rua da Caixa d'Água, 61 - Vila Nova Esperança", cidade: 'São Paulo - SP, 05158-490', tel: '(11) 99842-5187', lat: -23.4839, lng: -46.7574 },
  { id: 8, codigo: 'CS018000', nome: 'Cozinha Família Povo de Rua', end: 'Rua Vila Caiz, 05 - Vila Nova das Belezas', cidade: 'São Paulo - SP, 05841-150', tel: '(11) 95422-8373', lat: -23.6425, lng: -46.7268 },
  { id: 9, codigo: 'CS018847', nome: 'Cozinha Solidária Esperança', end: 'Rua Miguel Ferreira de Melo, 615 - Jardim Santo André', cidade: 'São Paulo - SP, 03932-080', tel: '(11) 94040-7640', lat: -23.6265, lng: -46.4678 },
  { id: 10, codigo: 'CS014684', nome: 'Cozinha Solidária IRV', end: 'Rua Soror Maria Celeste, 140 - Parque São Luís', cidade: 'São Paulo - SP, 05121-010', tel: '(11) 99314-5525', lat: -23.4892, lng: -46.7385 },
  { id: 11, codigo: 'CS019134', nome: 'Cozinha Solidária Luz do Saber', end: 'Rua Gregório Bogossian, 16 - Conj. Hab. Sítio Conceição', cidade: 'São Paulo - SP, 08474-410', tel: '(11) 9995-6685', lat: -23.5642, lng: -46.3875 },
  { id: 12, codigo: 'CS020537', nome: 'Cozinha Solidária SHD', end: 'Rua dos Pinheiros, 105 - Jardim Basilicata', cidade: 'Sumaré - SP, 13171-600', tel: '(19) 97135-5968', lat: -22.8168, lng: -47.2745 },
  { id: 13, codigo: 'CS017275', nome: 'Dona Lulu', end: 'Rua Professora Dina Rizzi, 488 - Jardim Aurora', cidade: 'São Paulo - SP, 08220-290', tel: '(11) 98665-8763', lat: -23.5415, lng: -46.4428 },
  { id: 14, codigo: 'CS018571', nome: 'Fazer o Bem sem Olhar a Quem', end: 'Praça Eduardo Rudge, 40 - Pari', cidade: 'São Paulo - SP, 03028-020', tel: '(11) 97968-7395', lat: -23.5352, lng: -46.6185 },
  { id: 15, codigo: 'CS017104', nome: 'Fiel do Bem', end: 'Rua Manuel Guilherme dos Reis, 480 - Parque Grajaú', cidade: 'São Paulo - SP, 04842-050', tel: '(11) 96104-8998', lat: -23.7667, lng: -46.6974 },
  { id: 16, codigo: 'CS018574', nome: 'Grupo Ação Solidária', end: 'Rua Goiás, 768 - Campos Elíseos', cidade: 'Ribeirão Preto - SP, 14085-460', tel: '(16) 91564-826', lat: -21.1645, lng: -47.8105 },
  { id: 17, codigo: 'CS019023', nome: 'Instituto Comunitário Divas em Ação', end: 'Rua José Giordano, 411 - Parque das Paineiras', cidade: 'São Paulo - SP, 05352-070', tel: '(11) 95222-6266', lat: -23.5684, lng: -46.7532 },
  { id: 18, codigo: 'CS018252', nome: 'Instituto Projeto em Nome da Fé - IPENF', end: 'Rua Maria Silvina Tavares, 403 - Morro do Índio', cidade: 'São Paulo - SP, 05818-280', tel: '(11) 94016-3241', lat: -23.6642, lng: -46.7648 },
  { id: 19, codigo: 'CS016403', nome: 'Multiplicando os Alimentos', end: 'Rua José Bento Cotolengo, 90 - Jd. das Imbuias', cidade: 'São Paulo - SP, 04829-000', tel: '(11) 9772-3584', lat: -23.7412, lng: -46.6685 },
  { id: 20, codigo: 'CS016402', nome: 'Projeto Alimenta para o Corpo que Alegra a Alma', end: 'Rua Rio Grande do Sul, 354, Galpão A - Jardim Algarve', cidade: 'Itaquaquecetuba - SP, 08573-000', tel: '(11) 99234-9026', lat: -23.4912, lng: -46.3458 },
  { id: 21, codigo: 'CS017139', nome: 'Projeto Fé & Obras', end: 'Rua Balbina Blumer Hoffman, 445 - Pq. Virgílio Viel', cidade: 'Sumaré - SP, 13178-441', tel: '(19) 99380-0999', lat: -22.8354, lng: -47.2412 }
];

// Divide automaticamente ao meio (11 na esquerda, 10 na direita)
const meio = Math.ceil(cozinhas.length / 2);
const colunaEsquerda = cozinhas.slice(0, meio);
const colunaDireita = cozinhas.slice(meio);

  const defaultProps = {
    center: { lat: -22.5000, lng: -47.7000 }, // Centralizado na Capital SP
    zoom: 8
  };

  const UnidadeItem = ({ nome, end, cidade, tel }: { nome: string, end: string, cidade: string, tel: string }) => (
  <div className="flex flex-col gap-2">
    {/* Título da Unidade */}
    <span className="text-xl md:text-2xl font-bold tracking-tight" style={{ color: '#0159A1' }}>
      {nome}
    </span>
    
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 w-full px-4">
      {/* 📍 Endereço em duas linhas */}
      <div className="flex items-start gap-1">
        <span className="text-sm mt-0.5">📍</span>
        <div className="flex flex-col text-sm text-gray-600 leading-tight">
          <span>{end}</span>
          <span>{cidade}</span>
        </div>
      </div>

      {/* 📞 Contato WhatsApp */}
      <a 
        href={`https://wa.me/55${tel.replace(/\D/g, '')}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 transition-all duration-300 hover:scale-105 group"
      >
        <FaWhatsapp size={20} style={{ color: '#25D366' }} className="flex-shrink-0 transform md:translate-y-[1.5px]" />
        <span className="text-sm text-gray-700 font-normal">
          {tel}
        </span>
      </a>
    </div>
  </div>
);

  return (
    <div className="min-h-screen bg-white">
      <main className="py-10 px-4">
        <div 
          className="max-w-6xl mx-auto rounded-3xl p-4 md:p-10 relative overflow-hidden bg-white shadow-2xl"
          style={{
            border: '1px solid #e2e8f0',
            boxShadow: 'inset 0 0 25px 2px #0159A1'
          }}
        >

          {/* Título e Subtítulo */}
          <div className="text-center mt-0 md:mt-[-10px] mb-6">
            <h2 className="font-bold mb-4" 
              style={{ 
                color: '#0159A1',
                fontSize: '42px', /* 👈 Ajuste aqui o tamanho do título principal (ex: 40px, 44px, 48px) */
                fontWeight: '700'
              }}>
              COZINHAS SOLIDARIAS
              <span className="block mt-6 opacity-90 font-semibold"
                style={{
                  fontSize: '24px' /* 👈 Ajuste aqui o tamanho do subtítulo (ex: 20px, 24px, 28px) */
                }}>
                ACOMPANHE NOSSA REDE EM TEMPO REAL
              </span>
            </h2>
          </div>

          {/* 🗺️ MAPA */}
          <div className="w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden shadow-inner border border-gray-200 relative">
            <GoogleMapReact
              bootstrapURLKeys={{ key: 'AIzaSyBJpl4BjN5-I79fNhVkQqq55KTPDkw0O0g' }}
              defaultCenter={defaultProps.center}
              defaultZoom={defaultProps.zoom}
              options={{ gestureHandling: 'greedy' }} 
              onGoogleApiLoaded={({ map }) => {
                setTimeout(() => {
                window.dispatchEvent(new Event('resize'));
                    }, 500);
                }}
            >
              {cozinhas.map(cozinha => (
                <Marker
                  key={cozinha.id}
                  lat={cozinha.lat}
                  lng={cozinha.lng}
                  text={cozinha.nome}
                />
              ))}
            </GoogleMapReact>
          </div>

          {/* 🚀 BOTÃO VOLTAR (Original Kabelo Rock) */}
          <div className="flex justify-center mt-8 w-full">
              <button 
                  onClick={() => navigate('/')} 
                  className={`
                      group flex flex-col items-center gap-2.5 
                      px-6 py-2 rounded-3xl transition-all duration-300 
                      !border-none outline-none shadow-lg hover:scale-105
                      cursor-pointer {/* 👈 Classe adicionada para transformar a seta na mãozinha */}
                  `}
                  style={{ 
                          borderRadius: '24px',
                          background: 'linear-gradient(to right, #ffffff, #ffffff)',
                          border: '1px solid #e2e8f0',
                          boxShadow: 'inset 0 0 25px 2px #0159A1'
                  }}
              >
                  {/* 1. TEXTO SUPERIOR (Azul MOVER) */}
                  <span 
                      className="font-bold uppercase text-sm tracking-widest"
                      style={{ color: '#0159A1' }}
                  >
                      Voltar para o Site
                  </span>
                  
                  {/* 2. CÍRCULO COM GRADIENTE E MARCA 'MOVER' */}
                  <div className="flex items-center justify-center w-full rounded-3xl p-1 md:p-2 relative overflow-hidden">
                      <span className="text-xl font-bold drop-shadow-sm flex items-center">

                          {/* 🖼️ Nome 'MOVER' Colorido (Micro-versão da logo) */}
                          <span className="text-xl font-bold drop-shadow-sm flex items-center">
                              
                              {/* 2.2 Nome Colorido 'MOVER' com fonte MoverReservada (.woff2)*/}
                              <span 
                                  className="text-2xl md:text-3xl font-bold tracking-tighter leading-none"
                                  style={{ 
                                      fontFamily: "'MoverReservada', sans-serif",
                                      fontSize: '28px',
                                      filter: "drop-shadow(1px 1px 0px rgba(0,0,0,0.1))" 
                                  }}
                              >
                                  <span style={{ color: '#0159A1' }}>M</span>
                                  <span style={{ color: '#8B3035' }}>O</span>
                                  <span style={{ color: '#0C5F43' }}>V</span>
                                  <span style={{ color: '#CFA922' }}>E</span>
                                  <span style={{ color: '#575756' }}>R</span>
                              </span>
                          </span>
                      </span>
                  </div>
              </button>
          </div>

        </div>          
        
      </main>

      {/* 📋 LISTA DE UNIDADES - GRADIENTE BOX */}
      <div 
        className="max-w-7xl mx-auto rounded-3xl p-6 md:p-10 relative overflow-hidden bg-white shadow-2xl mt-12"
        style={{
          border: '1px solid #e2e8f0',
          boxShadow: 'inset 0 0 25px 2px #0159A1'
        }}
      >
        {/* Título interno da caixa (Opcional, se quiser manter o padrão) */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2" style={{ color: '#0159A1' }}>
            Nossas Cozinhas Solidárias
          </h2>
          <p className="text-gray-500 font-medium">Endereços e Contatos Oficiais</p>
        </div>

        {/* Grid das Colunas alimentado pela base única */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
  
          {/* ⬅️ COLUNA DA ESQUERDA */}
          <div className="flex flex-col gap-10">
            {colunaEsquerda.map((unidade) => (
              <UnidadeItem key={unidade.id} {...unidade} />
            ))}
          </div>

          {/* ➡️ COLUNA DA DIREITA */}
          <div className="flex flex-col gap-10">
            {colunaDireita.map((unidade) => (
              <UnidadeItem key={unidade.id} {...unidade} />
            ))}
          </div>  

        </div>

        {/* 🚀 BOTÃO VOLTAR (Original Kabelo Rock) */}
          <div className="flex justify-center mt-8 w-full">
              <button 
                  onClick={() => navigate('/')} 
                  className={`
                      group flex flex-col items-center gap-2.5 
                      px-6 py-2 rounded-3xl transition-all duration-300 
                      !border-none outline-none shadow-lg hover:scale-105
                      cursor-pointer {/* 👈 Classe adicionada para transformar a seta na mãozinha */}
                  `}
                  style={{ 
                          borderRadius: '24px',
                          background: 'linear-gradient(to right, #ffffff, #ffffff)',
                          border: '1px solid #e2e8f0',
                          boxShadow: 'inset 0 0 25px 2px #0159A1'
                  }}
              >
                  {/* 1. TEXTO SUPERIOR (Azul MOVER) */}
                  <span 
                      className="font-bold uppercase text-sm tracking-widest"
                      style={{ color: '#0159A1' }}
                  >
                      Voltar para o Site
                  </span>
                  
                  {/* 2. CÍRCULO COM GRADIENTE E MARCA 'MOVER' */}
                  <div className="flex items-center justify-center w-full rounded-3xl p-1 md:p-2 relative overflow-hidden">
                      <span className="text-xl font-bold drop-shadow-sm flex items-center">

                          {/* 🖼️ Nome 'MOVER' Colorido (Micro-versão da logo) */}
                          <span className="text-xl font-bold drop-shadow-sm flex items-center">
                              
                              {/* 2.2 Nome Colorido 'MOVER' com fonte MoverReservada (.woff2)*/}
                              <span 
                                  className="text-2xl md:text-3xl font-bold tracking-tighter leading-none"
                                  style={{ 
                                      fontFamily: "'MoverReservada', sans-serif",
                                      fontSize: '28px',
                                      filter: "drop-shadow(1px 1px 0px rgba(0,0,0,0.1))" 
                                  }}
                              >
                                  <span style={{ color: '#0159A1' }}>M</span>
                                  <span style={{ color: '#8B3035' }}>O</span>
                                  <span style={{ color: '#0C5F43' }}>V</span>
                                  <span style={{ color: '#CFA922' }}>E</span>
                                  <span style={{ color: '#575756' }}>R</span>
                              </span>
                          </span>
                      </span>
                  </div>
              </button>
        </div>

      </div>  

      {/* 🚀 RODAPÉ (Original Kabelo Rock) */}
      <div className="w-full z-30">
          <footer className="bg-black/90 backdrop-blur-sm py-2 border-t border-gray-900">
              <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-2">
                  
                  <img 
                      src={logo_mover_catavento} 
                      alt="Logo Footer" 
                      className="w-10 md:w-12 opacity-80" 
                  />

                  <div className="flex flex-col items-center text-center gap-0 leading-none">
                      <span className="font-bold text-gray-200 text-sm block">
                          MOVER                  
                      </span>                         
                      <span className="text-gray-400 text-[10px] md:text-xs block">
                          Movimento Organizacional Vencer, Educar e Realizar
                      </span>
                      
                      <span className="text-gray-600 text-[9px] block mt-3 mb-0.5">
                          © 2026 MOVER. Todos os direitos reservados.
                      </span>
                  </div>

              </div>
          </footer>
      </div> 
    </div>  
  );
};

export default CozinhaSolidaria;