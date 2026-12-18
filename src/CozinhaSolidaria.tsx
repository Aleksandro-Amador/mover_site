import React, { useEffect } from 'react';
import GoogleMapReact from 'google-map-react';
import { useNavigate } from 'react-router-dom';
import { FaFilePdf } from 'react-icons/fa';
import { FaWhatsapp } from 'react-icons/fa6';

// ============================================================================
// 📦 IMPORTAÇÃO DE IMAGENS E LOGOTIPOS
// ============================================================================

// Imports das Imagens do Programa Nacional (Caminhos ajustados para ./assets)
import img_34_site from './assets/images/image_34_site_logo_cozinha_solidaria_nacional.webp';
import img_35_site from './assets/images/image_35_site_membros_logo_cozinha_solidaria_nacional.webp';
import img_36_site from './assets/images/image_36_site_covenio_logo_cozinha_solidaria_nacional.webp';

// Logos (Pasta logos)
import logo_mover_catavento from './assets/logos/logo_2_site_mover_catavento.webp';

// ============================================================================
// 📍 COMPONENTE DE MARCADOR DO MAPA (MARKER)
// ============================================================================

// Tipagem das propriedades do Pino (lat e lng exigidos pelo GoogleMapReact)
interface MarkerProps {
  text: string;
  lat: number;
  lng: number;
}

// Marker com Suporte a Clique (Mobile) e Hover (PC)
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

// ============================================================================
// 🗂️ BASE DE DADOS UNIFICADA DAS COZINHAS SOLIDÁRIAS
// ============================================================================

// Base única (Alimenta simultaneamente os pinos do Mapa e a Lista de Contatos)
const cozinhas = [
  { id: 1, codigo: 'CS019018', nome: 'ARTC - Associação Recanto Tia Cecília', end: 'Rua Elza Dalmolin Astolfi, 173', bairro: 'Jardim Manchester', cidade: 'Sumaré - SP, 13178-383', tel: '(19) 99637-1476', lat: -22.8432, lng: -47.2315 },
  { id: 2, codigo: 'CS018340', nome: 'Benvinda de Jesus', end: 'Rua das Giestas, 362', bairro: 'Vila Bela', cidade: 'São Paulo - SP, 03202-000', tel: '(11) 95497-9928', lat: -23.5861, lng: -46.5732 },
  { id: 3, codigo: 'CS018777', nome: 'Comunidade Cura', end: 'Rua Palmiro Novi, 297', bairro: 'Residencial Ipiranga', cidade: 'Sumaré - SP, 13175-520', tel: '(19) 3832-1748', lat: -22.8465, lng: -47.2343 },
  { id: 4, codigo: 'CS015453', nome: 'Cozinha Assomary (Bauru sem Fome)', end: 'Rua Antônio Alcazar N5-153, 5153', bairro: 'Mary Dota', cidade: 'Bauru - SP, 17048-150', tel: '(14) 99182-4446', lat: -22.3117, lng: -49.0234 },
  { id: 5, codigo: 'CS018522', nome: 'Cozinha da Infam', end: 'Praça Leonardo de Barros Carvalho / Praça Amadeu Lacerda, 807', bairro: 'Vila Nhocuné', cidade: 'São Paulo - SP, 03563-110', tel: '(11) 2742-2163', lat: -23.5312, lng: -46.4862 },
  { id: 6, codigo: 'CS015425', nome: 'Cozinha do Filzão', end: 'Rua Dr. Rafael Parisi, 348', bairro: 'Americanópolis', cidade: 'São Paulo - SP, 04411-000', tel: '(11) 95917-1637', lat: -23.6668, lng: -46.6433 },
  { id: 7, codigo: 'CS015938', nome: 'Cozinha Experimental Lia Esperança', end: 'Rua da Caixa d’Água, 61', bairro: 'Vila Nova Esperança', cidade: 'São Paulo - SP, 05158-490', tel: '(11) 99842-5187', lat: -23.4839, lng: -46.7574 },
  { id: 8, codigo: 'CS018000', nome: 'Cozinha Família Povo de Rua', end: 'Rua Vila Caiz, 05', bairro: 'Vila Nova das Belezas', cidade: 'São Paulo - SP, 05841-150', tel: '(11) 95422-8373', lat: -23.6425, lng: -46.7268 },
  { id: 9, codigo: 'CS018847', nome: 'Cozinha Solidária Esperança', end: 'Rua Miguel Ferreira de Melo, 615', bairro: 'Jardim Santo André', cidade: 'São Paulo - SP, 03932-080', tel: '(11) 94040-7640', lat: -23.6265, lng: -46.4678 },
  { id: 10, codigo: 'CS014684', nome: 'Cozinha Solidária IRV', end: 'Rua Soror Maria Celeste, 140', bairro: 'Parque São Luís', cidade: 'São Paulo - SP, 05121-010', tel: '(11) 99314-5525', lat: -23.4892, lng: -46.7385 },
  { id: 11, codigo: 'CS019134', nome: 'Cozinha Solidária Luz do Saber', end: 'Rua Gregório Bogossian, 16', bairro: 'Conj. Hab. Sítio Conceição', cidade: 'São Paulo - SP, 08474-410', tel: '(11) 9995-6685', lat: -23.5642, lng: -46.3875 },
  { id: 12, codigo: 'CS020537', nome: 'Cozinha Solidária SHD', end: 'Rua dos Pinheiros, 105', bairro: 'Jardim Basilicata', cidade: 'Sumaré - SP, 13171-600', tel: '(19) 97135-5968', lat: -22.8168, lng: -47.2745 },
  { id: 13, codigo: 'CS017275', nome: 'Dona Lulu', end: 'Rua Professora Dina Rizzi, 488', bairro: 'Jardim Aurora', cidade: 'São Paulo - SP, 08220-290', tel: '(11) 98665-8763', lat: -23.5415, lng: -46.4428 },
  { id: 14, codigo: 'CS018571', nome: 'Fazer o Bem sem Olhar a Quem', end: 'Praça Eduardo Rudge, 40', bairro: 'Pari', cidade: 'São Paulo - SP, 03028-020', tel: '(11) 97968-7395', lat: -23.5352, lng: -46.6185 },
  { id: 15, codigo: 'CS017104', nome: 'Fiel do Bem', end: 'Rua Manuel Guilherme dos Reis, 480', bairro: 'Parque Grajaú', cidade: 'São Paulo - SP, 04842-050', tel: '(11) 96104-8998', lat: -23.7667, lng: -46.6974 },
  { id: 16, codigo: 'CS018574', nome: 'Grupo Ação Solidária', end: 'Rua Goiás, 768', bairro: 'Campos Elíseos', cidade: 'Ribeirão Preto - SP, 14085-460', tel: '(16) 91564-826', lat: -21.1645, lng: -47.8105 },
  { id: 17, codigo: 'CS019023', nome: 'Instituto Comunitário Divas em Ação', end: 'Rua José Giordano, 411', bairro: 'Parque das Paineiras', cidade: 'São Paulo - SP, 05352-070', tel: '(11) 95222-6266', lat: -23.5684, lng: -46.7532 },
  { id: 18, codigo: 'CS018252', nome: 'Instituto Projeto em Nome da Fé - IPENF', end: 'Rua Maria Silvina Tavares, 403', bairro: 'Morro do Índio', cidade: 'São Paulo - SP, 05818-280', tel: '(11) 94016-3241', lat: -23.6642, lng: -46.7648 },
  { id: 19, codigo: 'CS016403', nome: 'Multiplicando os Alimentos', end: 'Rua José Bento Cotolengo, 90', bairro: 'Jardim das Imbuias', cidade: 'São Paulo - SP, 04829-000', tel: '(11) 9772-3584', lat: -23.7412, lng: -46.6685 },
  { id: 20, codigo: 'CS016402', nome: 'Projeto Alimenta para o Corpo que Alegra a Alma', end: 'Rua Rio Grande do Sul, 354, Galpão A', bairro: 'Jardim Algarve', cidade: 'Itaquaquecetuba - SP, 08573-000', tel: '(11) 99234-9026', lat: -23.4912, lng: -46.3458 },
  { id: 21, codigo: 'CS017139', nome: 'Projeto Fé & Obras', end: 'Rua Balbina Blumer Hoffman, 445', bairro: 'Parque Virgílio Viel', cidade: 'Sumaré - SP, 13178-441', tel: '(19) 99380-0999', lat: -22.8354, lng: -47.2412 }
];

// Lógica de divisão automática ao meio para as colunas (11 na esquerda, 10 na direita)
const meio = Math.ceil(cozinhas.length / 2);
const colunaEsquerda = cozinhas.slice(0, meio);
const colunaDireita = cozinhas.slice(meio);

// ============================================================================
// 🧩 SUB-COMPONENTES DE INTERFACE (CARD DA UNIDADE E BOTÃO VOLTAR)
// ============================================================================

// Card individual de cada Cozinha Solidária na listagem
const UnidadeItem = ({ nome, end, bairro, cidade, tel }: { nome: string, end: string, bairro: string, cidade: string, tel: string }) => {
  // 1. Separa "Cidade - SP" e o CEP a partir da string "Cidade - SP, 00000-000"
  const [cidadeUF, cepRaw] = cidade.split(',').map((parte) => parte.trim());

  // 2. Quebra o endereço em duas linhas caso ultrapasse 40 caracteres
  const formatarEndereco = (texto: string) => {
    if (texto.length <= 40) return [texto];
    const pontoCorte = texto.lastIndexOf(' ', 40);
    if (pontoCorte === -1) return [texto];
    return [texto.slice(0, pontoCorte), texto.slice(pontoCorte + 1)];
  };

  const linhasEndereco = formatarEndereco(end);

  return (
    <div className="flex flex-col gap-2">
      {/* Título da Unidade */}
      <span className="text-xl md:text-2xl font-bold tracking-tight" style={{ color: '#0159A1' }}>
        {nome}
      </span>
        
      <div className="flex flex-col gap-2.5 w-full px-4">
        {/* 📍 Endereço estruturado: Logradouro (>40 chars quebra) / Bairro - Cidade - UF / CEP */}
        <div className="flex items-start gap-2">
          <span className="text-sm mt-0.5 w-5 text-center flex-shrink-0">📍</span>
          <div className="flex flex-col text-sm text-gray-600 leading-tight">
            {linhasEndereco.map((linha, index) => (
              <span key={index}>{linha}</span>
            ))}
            <span>{bairro} - {cidadeUF}</span>
            {cepRaw && <span>CEP: {cepRaw}</span>}
          </div>
        </div>

        {/* 📞 Contato WhatsApp alinhado com o alfinete acima */}
        <a 
          href={`https://wa.me/55${tel.replace(/\D/g, '')}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition-all duration-300 hover:scale-105 group w-fit"
        >
          <FaWhatsapp size={20} style={{ color: '#25D366' }} className="flex-shrink-0" />
          <span className="text-sm text-gray-700 font-normal whitespace-nowrap">
            {tel}
          </span>
        </a>
      </div>
    </div>
  );
};

// 🚀 BOTÃO VOLTAR REUTILIZÁVEL (Original Kabelo Rock)
const BotaoVoltarMover: React.FC<{ onClick: () => void, marginClass?: string }> = ({ onClick, marginClass = 'mt-8' }) => (
  <div className={`flex justify-center ${marginClass} w-full`}>
    <button 
      onClick={onClick} /* Garante que volta para a home */
      className="group flex flex-col items-center gap-2.5 px-6 py-2 rounded-3xl transition-all duration-300 !border-none outline-none shadow-lg hover:scale-105 cursor-pointer"
      style={{ 
        /* 🚀 O GRADIENTE E A SOMBRA NO BOTÃO TODO */
        borderRadius: '24px',
        background: 'linear-gradient(to right, #ffffff, #ffffff)',
        border: '1px solid #e2e8f0',
        boxShadow: 'inset 0 0 25px 2px #0159A1'
      }}
    >
      {/* 1. TEXTO SUPERIOR (Azul MOVER) */}
      <span 
        className="font-bold uppercase tracking-widest leading-none"
        style={{ color: '#0159A1', fontSize: '10px' }}
      >
        Pagina Inicial
      </span>
      
      {/* 2. CÍRCULO COM GRADIENTE E MARCA 'MOVER' */}
      <div className="flex items-center justify-center w-full rounded-3xl p-1 md:p-2 relative overflow-hidden">
        {/* 🖼️ Nome 'MOVER' Colorido (Micro-versão da logo) */}
        <span className="text-xl font-bold drop-shadow-sm flex items-center">
          {/* 2.2 Nome Colorido 'MOVER' com fonte MoverReservada (.woff2) */}
          <span 
            className="text-2xl md:text-3xl font-bold tracking-tighter leading-none"
            style={{ 
              fontFamily: "'MoverReservada', sans-serif",
              fontSize: '20px',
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
      </div>
    </button>
  </div>
);

// ============================================================================
// 🏛️ COMPONENTE PRINCIPAL UNIFICADO: PROGRAMA NACIONAL COZINHA SOLIDÁRIA
// ============================================================================

const CozinhaSolidaria: React.FC = () => {
  const navigate = useNavigate();

  // Garante que a página sempre abra no topo ao navegar
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Coordenadas centrais e nível de zoom inicial do Google Maps
  const defaultProps = {
    center: { lat: -22.5000, lng: -47.7000 }, // Centralizado no Estado de SP
    zoom: 8
  };

  return (
    <div className="min-h-screen bg-white relative">
      {/* Container externo para dar respiro à moldura */}
      <main className="max-w-6xl mx-auto px-4 pt-12 mt-8 md:pt-4 pb-24 space-y-12">

        {/* 🟦 1. CAIXA GRADIENTE MESTRE (A Moldura Mover - Programa Nacional) */}
        <div 
          className="rounded-3xl p-8 md:p-16 relative overflow-hidden"
          style={{
            background: 'linear-gradient(to right, #ffffff, #ffffff)',
            border: '1px solid #e2e8f0',
            boxShadow: 'inset 0 0 25px 2px #0159A1'
          }}
        >
          {/* 1. TÍTULO PRINCIPAL DO PROGRAMA */}
            <div className="text-center">
              <h2 
                className="font-bold uppercase tracking-tight"
                style={{ color: '#0159A1' }}
              >
                {/* Tamanho individual de "Programa" */}
                <span className="block" style={{ fontSize: '26px', lineHeight: '1.2' }}>
                  Programa Nacional
                </span>

                {/* Tamanho individual de "Cozinha Solidaria" + espaço entre elas (mt-2) */}
                <span 
                  className="block mt-4 md:whitespace-nowrap" 
                  style={{ fontSize: '34px', lineHeight: '1.2' }}
                >
                  Cozinha Solidaria
                </span>
              </h2>
            </div>

          {/* 2. LOGO PRINCIPAL DO PROGRAMA */}
          <div className="w-full flex justify-center mt-14 mb-12">
            <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-xl max-w-[450px]">
              <img 
                src={img_34_site} 
                alt="Logo Cozinha Solidária Nacional" 
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* 3. BLOCO DE TEXTO INSTITUCIONAL */}
          <div 
            className="space-y-8 text-justify"
            style={{ 
              fontFamily: '"Roboto", sans-serif', 
              fontSize: '18px', 
              lineHeight: '1.8', 
              color: '#4b5563' 
            }}
          >
            <p>
              A parceria da <strong>MOVER Helipa</strong> como entidade gestora de{" "}
              <strong>39 cozinhas solidárias</strong> no âmbito do Programa Nacional de Cozinha Solidária 
              do Ministério de Desenvolvimento e Assistência Social, Família e Combate A Fome, é crucial 
              uma vez que para anteder a realidade das comunidades carentes anteriormente mencionadas, 
              incluindo Heliópolis e outros bairros e cidades vulneráveis do Estado de São Paulo. 
              Essas áreas enfrentam desafios significativos de desigualdade social, pobreza, falta de 
              acesso a serviços básicos como assistência social, educação e saúde, e possem altos 
              índices de insegurança alimentar e nutricional.
            </p>

            <p>
              A <strong>MOVER Helipa</strong> exercendo o papel de entidade gestora das cozinhas solidárias, 
              visa apoiar e beneficiar diretamente pessoas em situação de vulnerabilidade e risco social, 
              incluindo população em situação de rua e em insegurança alimentar. Sobretudo apoiar as 
              cozinhas solidárias em sua gestão, atuação e organização uma vez que estas terão o papel 
              mais importante que é fornecer as refeições diárias para essas comunidades, não apenas 
              garantindo acesso a alimentação adequada, mas também promovendo a inclusão social e o 
              fortalecimento comunitário.
            </p>

            <p>
              O Programa Nacional de Cozinha Solidária, estabelecido pela Lei nº 14.628 e regulamentado 
              pelo Decreto nº 11.937 de 2024, oferece um arcabouço legal e operacional para a 
              implementação dessas iniciativas. A MOVER Helipa, com sua expertise e comprometimento 
              comunitário, está posicionada de maneira ideal para assumir a função de entidade gestora 
              e apoiar o trabalho já realizado pelas cozinhas solidárias habilitadas de forma eficaz, 
              utilizando práticas sustentáveis e inclusivas que beneficiarão diretamente o público 
              beneficiário onde estão localizadas as cozinhas.
            </p>

            <p>
              A realidade contemplada pela parceria é a de combater a fome e fortalecer a segurança 
              alimentar e nutricional dessas populações, promovendo a inclusão social e melhorando a 
              qualidade de vida. As ações propostas neste plano de trabalho e inerentes ao Programa 
              Nacional de Cozinha Solidária, serão executadas através de <strong>39 cozinhas solidárias</strong> 
              geridas pela MOVER Helipa. Estas cozinhas estão estrategicamente distribuídas em áreas 
              periféricas e vulneráveis da cidade e estado de São Paulo, atendendo diretamente pessoas 
              em situação de rua, em insegurança alimentar e nutricional, além de outros grupos em risco social.
            </p>

            <p>
              A população diretamente beneficiada inclui pessoas vulneráveis, como famílias de baixa renda, 
              mães solo, migrantes e trabalhadores informais das comunidades. A iniciativa não apenas 
              fornecerá refeições diárias, mas também promoverá a capacitação de toda equipe gestora das 
              cozinhas em diversas áreas, incentivando a autonomia, processos organizacionais e 
              planejamento das entidades e pessoas responsáveis pelas cozinhas solidárias. Além disso, 
              as cozinhas solidárias servirão como centros comunitários, facilitando o engajamento social 
              e a criação de redes de apoio aos beneficiários.
            </p>

            {/* INFO BOX TÉCNICO (Documentos Oficiais, Repasses e Equipe) */}
            <div 
              className="bg-blue-50 p-6 md:p-10 rounded-2xl border-l-8 border-[#0159A1] mt-12 space-y-4"
              style={{
                background: 'linear-gradient(to right, #ffffff, #ffffff)',
                border: '1px solid #e2e8f0',
                boxShadow: 'inset 0 0 25px 2px #0159A1'
              }}
            >
              {/* 📄 TERMO AJUSTADO COM O ÍCONE DO PDF */}
              <div className="flex items-center gap-3 flex-wrap">
                <p className="text-xl font-bold text-[#0159A1] m-0">
                  <a 
                    href="/arquivos/Termo_Aditivo_19599381_SEI_19599381_TC_968936.pdf"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:underline cursor-pointer"
                    title="Visualizar PDF do Termo de Colaboração"
                  >
                    4º Termo de Aditivo - TC 968936/2024
                  </a>
                </p>
                <a 
                  href="/arquivos/Termo_Aditivo_19599381_SEI_19599381_TC_968936.pdf"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex"
                  title="Visualizar PDF do Termo de Colaboração"
                >
                  <FaFilePdf 
                    size={24} 
                    className="text-red-500 hover:text-red-600 cursor-pointer drop-shadow-sm mt-0.5 transition-colors duration-200" 
                  />
                </a>
              </div>

              {/* 👇 OS PARÁGRAFOS DE DOCUMENTAÇÃO E VALORES NESTA DIV COM space-y-1.5 e (pl-6) */}
              <div className="space-y-1.5 pl-6">

                {/* 📄 PLANO DE TRABALHO COM ÍCONE DO PDF */}
                <div className="flex items-center gap-2">
                  <p className="text-base text-gray-700 m-0">
                    <a 
                      href="/arquivos/SESAN__Plano_de_Trabalho_SEI_19566907_TC_968936.pdf"
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:underline cursor-pointer"
                      title="Visualizar PDF do Plano de Trabalho"
                    >
                      <strong>Plano de Trabalho</strong>
                    </a>
                  </p>
                  <a 
                    href="/arquivos/SESAN__Plano_de_Trabalho_SEI_19566907_TC_968936.pdf"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex"
                    title="Visualizar PDF do Plano de Trabalho"
                  >
                    <FaFilePdf 
                      size={20} 
                      className="text-red-500 hover:text-red-600 cursor-pointer drop-shadow-sm transition-colors duration-200" 
                    />
                  </a>
                </div>

                {/* 📄 TERMO DE COLABORAÇÃO COM ÍCONE DO PDF */}
                <div className="flex items-center gap-2">
                  <p className="text-base text-gray-700 m-0">
                    <a 
                      href="/arquivos/Termo_Colaboracao_968936.pdf"
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:underline cursor-pointer"
                      title="Visualizar PDF do Termo de Colaboração"
                    >
                      <strong>Termo de Colaboração Nº 968936/2024</strong>
                    </a>
                  </p>
                  <a 
                    href="/arquivos/Termo_Colaboracao_968936.pdf"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex"
                    title="Visualizar PDF do Termo de Colaboração"
                  >
                    <FaFilePdf 
                      size={20} 
                      className="text-red-500 hover:text-red-600 cursor-pointer drop-shadow-sm transition-colors duration-200" 
                    />
                  </a>
                </div>

                {/* 📄 EXTRATO DE TERMO DE ADITIVO COM ÍCONE DO PDF */}
                <div className="flex items-center gap-2">
                  <p className="text-base text-gray-700 m-0">
                    <a 
                      href="/arquivos/Publicacao_19616310_DOU_23.11.2026.pdf"
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:underline cursor-pointer"
                      title="Visualizar PDF do Extrato de Termo de Aditivo"
                    >
                      <strong>Extrato de Termo de Aditivo</strong>
                    </a>
                  </p>
                  <a 
                    href="/arquivos/Publicacao_19616310_DOU_23.11.2026.pdf"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex"
                    title="Visualizar PDF do Extrato de Termo de Aditivo"
                  >
                    <FaFilePdf 
                      size={20} 
                      className="text-red-500 hover:text-red-600 cursor-pointer drop-shadow-sm transition-colors duration-200" 
                    />
                  </a>
                </div>

                {/* DADOS DE VIGÊNCIA E VALOR GLOBAL */}
                <p className="text-base text-gray-700">
                  <strong>Período de Execução:</strong> 22/11/2024 à 28/02/2027
                </p>
                <p className="text-base text-gray-700">
                  <strong>Data de Assinatura do Instrumento:</strong> 22/11/2024
                </p>
                <p className="text-base text-gray-700">
                  <strong>Valor Total da Parceria:</strong> R$ 5.326.963,69
                </p>
                <p className="text-base text-gray-700">
                  <strong>Data Limite para Apresentação da Prestação de Contas:</strong> 29/05/2027
                </p>
                <p className="text-base font-bold text-[#0159A1] pt-4">
                  Valores Efetivamente Liberados pelo MDS:
                </p>


                {/* 📊 TABELA DE PARCELAS LIBERADAS PELO MDS */}
                <div className="overflow-x-auto rounded-xl border border-blue-200 shadow-sm my-3 mr-6">
                  <table className="w-full text-center border-collapse text-base">
                    <thead>
                      <tr style={{ backgroundColor: '#0159A1', color: '#ffffff' }} className="divide-x divide-blue-200">
                        <th className="py-2.5 px-4 font-bold whitespace-nowrap">1ª Parcela: 09/12/2024</th>
                        <th className="py-2.5 px-4 font-bold whitespace-nowrap">2ª Parcela: 31/12/2024</th>
                        <th className="py-2.5 px-4 font-bold whitespace-nowrap">3ª Parcela: 28/08/2024</th>
                        <th className="py-2.5 px-4 font-bold whitespace-nowrap">Total</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-700">
                      <tr className="bg-white">
                        <td className="py-2.5 px-4 whitespace-nowrap border-r border-blue-200">R$ 2.254.917,70</td>
                        <td className="py-2.5 px-4 whitespace-nowrap border-r border-blue-200">R$ 1.691.188,28</td>
                        <td className="py-2.5 px-4 whitespace-nowrap border-r border-blue-200">R$ 1.380.857,71</td>
                        <td className="py-2.5 px-4 font-bold text-[#0159A1] whitespace-nowrap">R$ 5.326.963,69</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* SITUAÇÃO DA PRESTAÇÃO DE CONTAS */}
                <p className="text-base text-gray-700 pt-4">
                  <strong>Situação da Prestação de Contas da Parceria:</strong> Plano de Trabalho / Termo de Referência em Execução 
                </p>
              </div>

              {/* 📊 SUB-BLOCO: EQUIPE DE TRABALHO DA ENTIDADE GESTORA */}
              <div className="pt-4 space-y-1.5">
                <p className="text-base font-bold text-[#0159A1] ml-6">
                  Remuneração da Equipe de Trabalho Prevista para os Respectivos Exercícios (Inciso VI)
                </p>

                {/* 📊 TABELA DE EQUIPE E REMUNERAÇÃO */}
                <div className="overflow-x-auto rounded-xl border border-blue-200 shadow-sm mx-6">
                  <table className="w-full text-left border-collapse text-base">
                    <thead>
                      <tr style={{ backgroundColor: '#0159A1', color: '#ffffff' }} className="divide-x divide-blue-200">
                        <th className="py-3 px-4 font-bold">Cargo Função</th>
                        <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Valor Previsto 2025</th>
                        <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Valor Previsto 2026</th>
                        <th className="py-3 px-4 font-bold text-right whitespace-nowrap">Valor Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-100 text-gray-700">
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Analista Administrativo</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 31.000,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 24.800,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 55.800,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Analista de Comunicação</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 32.500,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 26.000,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 58.500,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Articulador Social I</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 31.000,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 24.800,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 55.800,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Articulador Social II</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 27.900,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 24.800,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 52.700,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Articulador Social III</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 9.300,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 24.800,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 34.100,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Assessoria Contábil / PJ to Assistência Jurídica</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 6.000,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 12.000,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 18.000,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Assessoria de Comunicação do Projeto / PJ (to) Design Gráfico</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 15.700,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 16.800,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 32.500,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Auxiliar Serviços Gerais</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 8.250,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 13.200,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 21.450,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Coordenador Executivo</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 31.500,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 36.000,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 67.500,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Coordenador Pedagógico</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 19.250,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 0,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 19.250,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Oficineiros</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 4.000,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 16.000,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 20.000,00</td>
                      </tr>
                      <tr className="odd:bg-white even:bg-blue-50/70">
                        <td className="py-2.5 px-4 border-r border-blue-200">Técnico em Nutrição</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 10.500,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap border-r border-blue-200">R$ 28.000,00</td>
                        <td className="py-2.5 px-4 text-right whitespace-nowrap">R$ 38.500,00</td>
                      </tr>
                    </tbody>
                    <tfoot className="font-bold">
                      <tr style={{ backgroundColor: '#1164a8', color: '#ffffff' }}>
                        <td className="py-3 px-4 border-r border-blue-200" colSpan={3}>TOTAL</td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">R$ 474.100,00</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* 🏛️ SUB-BLOCO: IDENTIFICAÇÃO DA PARCERIA */}
              <div className="pt-4 space-y-1.5 pl-6">
                <p className="text-base font-bold text-[#0159A1]">
                  Identificação da Parceria
                </p>
                <div className="space-y-1.5">
                  <p className="text-base text-gray-700">
                    <strong>Organização da Sociedade Civil:</strong> Movimento Organizacional Vencer, Educar e Realizar – MOVER
                  </p>
                  <p className="text-base text-gray-700">
                    <strong>CNPJ Nº:</strong> 10.935.841/0001-44 — São Paulo / SP
                  </p>
                  <p className="text-base text-gray-700">
                    <strong>Representante Legal:</strong> José Renato Mundes Varjão - Presidente
                  </p>
                </div>
              </div>

            </div>

          </div> {/* Fim do bloco de texto */}

          {/* 🟦 2. CAIXA INTERNA DAS COZINHAS SOLIDÁRIAS (Mesmo padrão do INFO BOX TÉCNICO, dentro da Caixa Mestre) */}
          <div 
            className="p-6 md:p-10 rounded-2xl mt-12 space-y-4"
            style={{
              background: 'linear-gradient(to right, #ffffff, #ffffff)',
              border: '1px solid #e2e8f0',
              boxShadow: 'inset 0 0 25px 2px #0159A1'
            }}
          >

            {/* 📋 SUB-BLOCO 2.1: LISTA DE UNIDADES (Nossas Cozinhas Solidárias) */}
            <div>
              {/* Título e Subtítulo da Lista */}
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: '#0159A1' }}>
                  Nossas Cozinhas Solidárias
                </h2>
                <p className="text-lg md:text-xl font-semibold opacity-90" style={{ color: '#0159A1' }}>
                  Endereços e Contatos Oficiais
                </p>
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
            </div>

            {/* 🗺️ SUB-BLOCO 2.2: MAPA EM TEMPO REAL */}
            <div className="pt-10">
              {/* Título do Mapa */}
              <div className="text-center mb-8">
                <h2 
                  className="text-3xl md:text-2xl font-bold mb-2" 
                  style={{ 
                    color: '#0159A1',
                    wordSpacing: '-10px'
                  }}
                >
                  Acompanhamento da Nossa Rede em Tempo Real
                </h2>
              </div>

              {/* Mapa Interativo Google Maps (Com overflow-hidden para não vazar) */}
              <div className="w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden shadow-inner border border-gray-200 relative">
                <GoogleMapReact
                  bootstrapURLKeys={{ key: 'AIzaSyBJpl4BjN5-I79fNhVkQqq55KTPDkw0O0g' }}
                  defaultCenter={defaultProps.center}
                  defaultZoom={defaultProps.zoom}
                  options={{ gestureHandling: 'greedy' }} 
                  onGoogleApiLoaded={() => {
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
            </div> {/* Fim do Sub-bloco 2.2 (Mapa) */}

          </div> {/* 👈 FECHA A CAIXA 2 (Lista de Unidades + Mapa) AQUI */}

          {/* 🟦 3. CAIXA INTERNA DE ENCERRAMENTO (Título + Imagens do Programa + Link Governo Federal) */}
          <div 
            className="p-6 md:p-10 rounded-2xl mt-12 space-y-8"
            style={{
              background: 'linear-gradient(to right, #ffffff, #ffffff)',
              border: '1px solid #e2e8f0',
              boxShadow: 'inset 0 0 25px 2px #0159A1'
            }}
          >
            {/* 🏷️ TÍTULO DO BLOCO (Programa Nacional de Cozinha Solidaria) */}
            <div className="text-center">
              <h2 
                className="font-bold uppercase tracking-tight"
                style={{ color: '#0159A1' }}
              >
                {/* Tamanho individual de "Programa" */}
                <span className="block" style={{ fontSize: '18px', lineHeight: '1.2' }}>
                  Programa Nacional
                </span>

                {/* Tamanho individual de "Cozinha Solidaria" + espaço entre elas (mt-2) */}
                <span 
                  className="block mt-4 md:whitespace-nowrap" 
                  style={{ fontSize: '26px', lineHeight: '1.2' }}
                >
                  Cozinha Solidaria
                </span>
              </h2>
            </div>

            {/* 🖼️ IMAGENS FINAIS DO PROGRAMA (Empilhadas verticalmente) */}
            <div className="flex flex-col"> 
              <img 
                src={img_35_site} 
                alt="Equipe Cozinha Solidária" 
                className="w-full rounded-t-2xl shadow-md border border-gray-100 object-cover h-auto max-h-[500px]"
              />
              <img 
                src={img_36_site} 
                alt="Convênio Cozinha Solidária" 
                className="w-full rounded-b-2xl shadow-md border border-gray-100 object-cover h-auto max-h-[150px]"
              />
            </div>

            {/* 🔗 SUB-BLOCO: LINK OFICIAL DO GOVERNO FEDERAL (MDS) */}
            <div>
              <p className="text-sm font-bold uppercase text-gray-500 mb-2">
                Conheça mais sobre o programa Cozinha Solidária:
              </p>
            
              <a
                href="https://www.gov.br/mds/pt-br/acoes-e-programas/acesso-a-alimentos-e-a-agua/programa-cozinha-solidaria" 
                target="_blank" 
                rel="noopener noreferrer"
                className="!text-[#0159A1] font-bold underline text-lg inline-flex items-center gap-2 transition-transform duration-300 hover:scale-105 origin-left"
              >
                <span>Acesse aqui o Site do Governo Federal</span>

                {/* Ícone de link externo */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div> {/* Fim da Caixa 3 (Título + Imagens + Link Oficial) */}

          {/* 🚀 BOTÃO VOLTAR (Dentro da Caixa Mestre, após o encerramento) */}
          <BotaoVoltarMover onClick={() => navigate('/')} marginClass="mt-12 mb-0" />

        </div> {/* Fim da Caixa Mestre do Programa Nacional */}

      </main>

      {/* 💬 6.0 WHATSAPP FLUTUANTE (PARA NA LINHA PRETA DO RODAPÉ) */}
      <div className="sticky bottom-[60px] md:bottom-5 z-[99999] pointer-events-none flex justify-end pr-5 -mt-20 mb-14">
        <a 
          href="https://wa.me/5511996744126" 
          target="_blank" 
          rel="noopener noreferrer"
          className="pointer-events-auto flex items-center gap-3 group no-underline animate-[fadeInSlide_0.5s_ease]"
        >
          {/* 6.1 Balão de Ajuda */}
          <div className="bg-white text-[#333] py-2.5 px-4 rounded-[20px] shadow-lg text-sm font-medium transition-all duration-300 opacity-0 translate-x-5 group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap hidden md:block border border-gray-100">
            Podemos te ajudar?
          </div>

          {/* 6.2 Ícone Circular */}
          <div className="bg-[#25d366] text-white w-[60px] h-[60px] rounded-full flex justify-center items-center shadow-xl transition-all duration-300 group-hover:bg-[#128c7e] group-hover:scale-110">
            <FaWhatsapp size={35} />
          </div>
        </a>
      </div>

      {/* 🏁 7.0 RODAPÉ */}
      <div className="w-full -mt-10 relative z-40">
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
                {/* 🚀 2. O '-mt-0.5' é uma margem negativa, ele puxa o texto para cima */}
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