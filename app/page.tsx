import type { Metadata } from 'next'

interface Tool {
  name: string
  description: string
  url: string
  emoji: string
}

interface Category {
  title: string
  emoji: string
  tools: Tool[]
}

const categories: Category[] = [
  {
    title: 'Texto',
    emoji: '📝',
    tools: [
      {
        name: 'TextoFacil',
        description: 'Contador de caracteres, palavras e linhas',
        url: 'https://texto-facil-9h3.pages.dev',
        emoji: '🔤',
      },
      {
        name: 'GeradorFacil',
        description: 'Gerador de Lorem Ipsum, CPF, CNPJ e dados',
        url: 'https://gerador-facil.pages.dev',
        emoji: '🎲',
      },
      {
        name: 'LegendaFacil',
        description: 'Legendas prontas para redes sociais',
        url: 'https://legenda-facil-psi.vercel.app',
        emoji: '💬',
      },
    ],
  },
  {
    title: 'Imagem',
    emoji: '🖼️',
    tools: [
      {
        name: 'ImagemFacil',
        description: 'Editor de imagens online completo',
        url: 'https://imagem-facil.pages.dev',
        emoji: '🎨',
      },
      {
        name: 'QRFacil',
        description: 'Gerador de QR Code instantaneo',
        url: 'https://qr-facil-4qf.pages.dev',
        emoji: '📱',
      },
      {
        name: 'CoresFacil',
        description: 'Paleta de cores, conversao HEX/RGB/HSL',
        url: 'https://cores-facil.pages.dev',
        emoji: '🎯',
      },
    ],
  },
  {
    title: 'Audio',
    emoji: '🎵',
    tools: [
      {
        name: 'AudioFacil',
        description: 'Cortar, converter e editar audio online',
        url: 'https://audio-facil.pages.dev',
        emoji: '🎧',
      },
    ],
  },
  {
    title: 'Calculo',
    emoji: '🧮',
    tools: [
      {
        name: 'CalculaFacil',
        description: 'Calculadoras financeiras e matematicas',
        url: 'https://calcula-facil-ckd.pages.dev',
        emoji: '📊',
      },
      {
        name: 'DescontoFacil',
        description: 'Calculadora de descontos e porcentagem',
        url: 'https://desconto-facil.pages.dev',
        emoji: '🏷️',
      },
      {
        name: 'NotaFacil',
        description: 'Calculadora de notas, medias e aprovacao',
        url: 'https://nota-facil-6q5.pages.dev',
        emoji: '📚',
      },
    ],
  },
  {
    title: 'PDF',
    emoji: '📄',
    tools: [
      {
        name: 'PDFRapido',
        description: 'Juntar, dividir, comprimir e converter PDF',
        url: 'https://pdf-rapido.pages.dev',
        emoji: '📑',
      },
    ],
  },
  {
    title: 'Produtividade',
    emoji: '⚡',
    tools: [
      {
        name: 'TimerFacil',
        description: 'Cronometro, temporizador e Pomodoro',
        url: 'https://timer-facil.pages.dev',
        emoji: '⏱️',
      },
      {
        name: 'DataFacil',
        description: 'Calculadora de datas e diferencas',
        url: 'https://data-facil.pages.dev',
        emoji: '📅',
      },
      {
        name: 'CurriculoFacil',
        description: 'Criador de curriculo profissional',
        url: 'https://curriculo-facil-36r.pages.dev',
        emoji: '📋',
      },
    ],
  },
  {
    title: 'Conversao',
    emoji: '🔄',
    tools: [
      {
        name: 'ConverteFacil',
        description: 'Conversor de unidades (peso, medida, temperatura)',
        url: 'https://converte-facil-cso.pages.dev',
        emoji: '⚖️',
      },
      {
        name: 'ValidaFacil',
        description: 'Validador de CPF, CNPJ e documentos',
        url: 'https://valida-facil.pages.dev',
        emoji: '✅',
      },
    ],
  },
  {
    title: 'Saude',
    emoji: '❤️',
    tools: [
      {
        name: 'SaudeFacil',
        description: 'Calculadoras de IMC, TMB e saude',
        url: 'https://saude-facil.pages.dev',
        emoji: '💪',
      },
    ],
  },
  {
    title: 'Seguranca',
    emoji: '🔒',
    tools: [
      {
        name: 'SenhaSegura',
        description: 'Gerador de senhas fortes e seguras',
        url: 'https://senha-segura.pages.dev',
        emoji: '🔑',
      },
    ],
  },
  {
    title: 'Localizacao',
    emoji: '📍',
    tools: [
      {
        name: 'MapaFacil',
        description: 'Busca de CEP, coordenadas e distancias',
        url: 'https://mapa-facil-bym.pages.dev',
        emoji: '🗺️',
      },
    ],
  },
  {
    title: 'Entretenimento',
    emoji: '🎮',
    tools: [
      {
        name: 'JogosFacil',
        description: 'Jogos online gratis para todas as idades',
        url: 'https://jogos-facil.pages.dev',
        emoji: '🕹️',
      },
      {
        name: 'SorteioFacil',
        description: 'Sorteio, dados e numeros aleatorios',
        url: 'https://sorteio-facil.pages.dev',
        emoji: '🎰',
      },
    ],
  },
]

const totalTools = categories.reduce((acc, cat) => acc + cat.tools.length, 0)

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Ferramentas Gratis Online',
    description:
      'Colecao com 21 ferramentas online 100% gratuitas que funcionam direto no navegador.',
    url: 'https://ferramentas-gratis.vercel.app',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 sm:py-24 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            🛠️ Ferramentas Gratis Online
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto mb-6">
            {totalTools} utilitarios 100% gratuitos que funcionam direto no navegador.
            Sem cadastro, sem instalacao.
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            {categories.map((cat) => (
              <a
                key={cat.title}
                href={`#${cat.title.toLowerCase()}`}
                className="bg-white/15 hover:bg-white/25 backdrop-blur-sm px-4 py-2 rounded-full transition-colors"
              >
                {cat.emoji} {cat.title}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {categories.map((category) => (
          <section
            key={category.title}
            id={category.title.toLowerCase()}
            className="mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <span className="text-3xl">{category.emoji}</span>
              {category.title}
              <span className="text-sm font-normal text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {category.tools.length}{' '}
                {category.tools.length === 1 ? 'ferramenta' : 'ferramentas'}
              </span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.tools.map((tool) => (
                <a
                  key={tool.name}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100/50 transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl flex-shrink-0 group-hover:scale-110 transition-transform">
                      {tool.emoji}
                    </span>
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-lg">
                        {tool.name}
                      </h3>
                      <p className="text-gray-600 text-sm mt-1">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 text-blue-600 text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Acessar ferramenta
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center">
          <p className="text-gray-600 mb-2">
            Todas as {totalTools} ferramentas sao 100% gratuitas e funcionam direto
            no navegador.
          </p>
          <p className="text-gray-400 text-sm">
            Nenhum dado pessoal e coletado. Seus arquivos nunca saem do seu
            dispositivo.
          </p>
        </div>
      </footer>
    </>
  )
}
