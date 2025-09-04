import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Menu, 
  X, 
  DollarSign, 
  TrendingUp, 
  PieChart, 
  FileText, 
  Users, 
  Building, 
  Phone, 
  Mail,
  ExternalLink,
  ChevronDown,
  BarChart3,
  Calculator,
  Eye,
  Download,
  MapPin
} from 'lucide-react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', { email, message })
    setEmail('')
    setMessage('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-4 py-2 rounded-lg font-bold text-xl">
                TOM Web
              </div>
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-gray-800">Araraquara - SP</h1>
                <p className="text-sm text-gray-600">Transparência Orçamentária Municipal</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-6">
              <a href="#inicio" className="text-gray-700 hover:text-blue-600 transition-colors">Início</a>
              <a href="#planejamento" className="text-gray-700 hover:text-blue-600 transition-colors">Planejamento</a>
              <a href="#receitas" className="text-gray-700 hover:text-blue-600 transition-colors">Receitas</a>
              <a href="#despesas" className="text-gray-700 hover:text-blue-600 transition-colors">Despesas</a>
              <a href="#outras-info" className="text-gray-700 hover:text-blue-600 transition-colors">Outras Informações</a>
              <a href="#contato" className="text-gray-700 hover:text-blue-600 transition-colors">Contato</a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMenu}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col space-y-2">
                <a href="#inicio" className="text-gray-700 hover:text-blue-600 py-2 transition-colors">Início</a>
                <a href="#planejamento" className="text-gray-700 hover:text-blue-600 py-2 transition-colors">Planejamento</a>
                <a href="#receitas" className="text-gray-700 hover:text-blue-600 py-2 transition-colors">Receitas</a>
                <a href="#despesas" className="text-gray-700 hover:text-blue-600 py-2 transition-colors">Despesas</a>
                <a href="#outras-info" className="text-gray-700 hover:text-blue-600 py-2 transition-colors">Outras Informações</a>
                <a href="#contato" className="text-gray-700 hover:text-blue-600 py-2 transition-colors">Contato</a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                TOM Web Araraquara - SP
              </h1>
              <p className="text-xl mb-8 opacity-90">
                O blog de fiscalização do dinheiro público ou, se você preferir, de controle social do gasto público
              </p>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8">
                <div className="flex items-center mb-4">
                  <MapPin className="mr-2" size={20} />
                  <span className="font-semibold">População estimada (2017) - IBGE</span>
                </div>
                <div className="text-3xl font-bold">239.770 pessoas</div>
                <div className="text-sm opacity-80 mt-2">Prefeito: Edinho Silva (PT)</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4">Você sabe quanto a Prefeitura arrecada e como ela gasta o dinheiro dos seus impostos?</h3>
                <p className="text-lg mb-6">O TOM Web vai te ajudar a entender.</p>
                <Button 
                  size="lg" 
                  className="bg-white text-blue-600 hover:bg-gray-100"
                  onClick={() => document.getElementById('planejamento').scrollIntoView({ behavior: 'smooth' })}
                >
                  Explorar Dados
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lei Complementar Info */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-blue-50 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Lei Complementar 131/2009</h2>
              <p className="text-gray-700 leading-relaxed">
                De acordo com a Lei Complementar 131/2009, os governos da União, Estados e Municípios devem disponibilizar, 
                em tempo real, informações pormenorizadas sobre a execução orçamentária e financeira do respectivo ente governamental.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                O Município de Araraquara possui um site para verificação das receitas e despesas em tempo real, 
                sendo os valores atualizados diariamente.
              </p>
              <Button className="mt-6" variant="outline">
                <ExternalLink className="mr-2" size={16} />
                Acessar Site Oficial
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Planejamento Section */}
      <section id="planejamento" className="py-16 bg-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Planejamento</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Aqui disponibilizamos informações desde o planejamento dos gastos, quanto o governo pretende arrecadar 
              e até o detalhamento de cada despesa realizada.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <div className="bg-green-100 rounded-lg p-6 text-center">
                <h3 className="text-2xl font-bold text-green-800 mb-4">
                  Você, cidadão e cidadã, exercite seu direito de acesso a informações dos governos!
                </h3>
                <p className="text-green-700 mb-4">Como?</p>
                <Button className="bg-green-600 hover:bg-green-700">
                  Clique aqui e aprenda a solicitar uma informação
                </Button>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-lg p-8 shadow-lg">
                <div className="text-6xl font-bold text-blue-600 mb-2">R$ 700</div>
                <div className="text-2xl font-bold text-gray-800">milhões</div>
                <div className="text-sm text-gray-600 mt-4">
                  É o orçamento aproximado da Prefeitura de Araraquara para o ano de 2018. 
                  É mais ou menos quanto o governo acha que vai ter de suas despesas.
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="mr-2 text-blue-600" />
                  PPA - Longo Prazo
                </CardTitle>
                <CardDescription>Planejamento Plurianual</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Aprovado a cada 4 anos, o PPA serve para o governo organizar os pedidos da sociedade 
                  e submetê-los aos parlamentares.
                </p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full">
                    <Eye className="mr-2" size={16} />
                    Vídeo Explicativo
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <Download className="mr-2" size={16} />
                    PPA Vigente
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <FileText className="mr-2" size={16} />
                    Anteriores
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="mr-2 text-green-600" />
                  LDO
                </CardTitle>
                <CardDescription>Lei de Diretrizes Orçamentárias</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  As mudanças que ocorrem ano a ano exigem que o planejamento seja ajustado. 
                  Os governantes propõem as regras, que são aprovadas pelos parlamentares.
                </p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full">
                    <Eye className="mr-2" size={16} />
                    Vídeo Explicativo
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <Download className="mr-2" size={16} />
                    LDO Vigente
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <FileText className="mr-2" size={16} />
                    Anteriores
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calculator className="mr-2 text-purple-600" />
                  LOA
                </CardTitle>
                <CardDescription>Lei Orçamentária Anual</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  É o orçamento propriamente dito. O orçamento converte em realidade as reivindicações da população, 
                  definindo gastos conforme os recursos que o governo arrecada a cada ano.
                </p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full">
                    <Eye className="mr-2" size={16} />
                    Vídeo Explicativo
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <Download className="mr-2" size={16} />
                    LOA Vigente
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <FileText className="mr-2" size={16} />
                    Anteriores
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Receitas Section */}
      <section id="receitas" className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Receitas</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Certo, planejamento e orçamento foram aprovados, mas, DE ONDE VEM O DINHEIRO que a Prefeitura 
              usa para pagar seus compromissos? Só dos contribuintes de Araraquara?
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg mb-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Não. Toda Prefeitura tem fontes de recursos TRANSFERIDOS e PRÓPRIOS
                </h3>
                <p className="text-gray-600 mb-6">
                  Ou seja, tem o dinheiro que vem transferido dos Governos Estadual e Federal e tem o dinheiro 
                  que é arrecadado na própria cidade, com impostos como IPTU e outros.
                </p>
                <Button className="bg-green-600 hover:bg-green-700">
                  <ExternalLink className="mr-2" size={16} />
                  Clique e entenda melhor, com mais detalhes
                </Button>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">💰</div>
                <h4 className="text-xl font-bold text-gray-800">Tudo isso é RECEITA</h4>
              </div>
            </div>
          </div>

          {/* Araraquara 2016 Stats */}
          <div className="bg-blue-100 rounded-lg p-8 mb-12">
            <h3 className="text-2xl font-bold text-center text-blue-800 mb-8">ARARAQUARA 2016</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <div className="bg-green-500 text-white rounded-lg p-6 mb-4">
                  <div className="text-4xl font-bold">60%</div>
                  <div className="text-lg">vieram de fora de Araraquara</div>
                </div>
                <div className="bg-green-600 text-white rounded-lg p-4">
                  <div className="text-2xl font-bold">R$ 350 milhões</div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  por meio da transferência de impostos, convênios e outros repasses do Governo do Estado de SP e do Governo Federal
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-500 text-white rounded-lg p-6 mb-4">
                  <div className="text-4xl font-bold">40%</div>
                  <div className="text-lg">foram recursos próprios</div>
                </div>
                <div className="bg-blue-600 text-white rounded-lg p-4">
                  <div className="text-2xl font-bold">R$ 250 milhões</div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  arrecadados no Município com impostos como IPTU e outros
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Badge variant="secondary" className="text-lg px-6 py-2 mb-4">
              IPTU, ITBI, ISSQN, Taxas, Contribuições, Patrimonial, Imobiliária, de Serviços, outros
            </Badge>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Qual a fonte desses dados</h3>
            <p className="text-gray-600 mb-4">
              Graduandos do curso de Administração Pública da Unesp Araraquara levantam e sistematizam dados das contas públicas 
              das nove cidades da área de abrangência do SISMAR, alimentando uma complexa planilha chamada Painel Financeiro Municipal.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="outline">
                <Download className="mr-2" size={16} />
                Baixar Painel Financeiro
              </Button>
              <Button variant="outline">
                <ExternalLink className="mr-2" size={16} />
                Saiba mais
              </Button>
              <Button variant="outline">
                <BarChart3 className="mr-2" size={16} />
                Ver mais análises e gráficos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Despesas Section */}
      <section id="despesas" className="py-16 bg-yellow-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Despesas</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-800 mb-4">
                <strong>Parece muito dinheiro. E é.</strong>
              </p>
              <p className="text-xl text-gray-800 mb-4">
                E é público, tem que ser <span className="text-orange-600 font-bold">bem gasto</span> e{' '}
                <span className="text-red-600 font-bold">MUITO BEM FISCALIZADO</span>, para atender às demandas da sociedade.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg mb-12">
            <p className="text-lg text-gray-700 mb-6">
              Na hora de gastar, o governo tem que ter responsabilidade. Tem que pagar todos os servidores, 
              fornecedores, contratos e outros, sem sobrar e sem faltar dinheiro, respeitando o planejamento das leis orçamentárias.
            </p>
            <div className="text-center">
              <div className="inline-block bg-red-600 text-white px-8 py-4 rounded-lg text-2xl font-bold">
                São as DESPESAS
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Sobre os gastos da Prefeitura de Araraquara, apresentamos DUAS análises aqui no TOM Web
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <span className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4 text-xl font-bold">1</span>
                  As despesas agrupadas por função
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6">
                  Essa análise apresenta os valores despendidos nos vários setores e serviços ofertados pela Prefeitura. 
                  (Saúde, Educação, Gestão Urbana e Serviços Públicos, Políticas Públicas de Desenvolvimento Econômico e Social e Administração Pública Local).
                </p>
                <div className="bg-gray-100 rounded-lg p-4 mb-4">
                  <h4 className="font-bold mb-2">Despesas do Município de Araraquara por função - de 2009 a 2016</h4>
                  <p className="text-sm text-gray-600">Dados do painel financeiro elaborado pelos estagiários do curso de Administração Pública da Unesp</p>
                </div>
                <Button className="w-full">
                  <BarChart3 className="mr-2" size={16} />
                  Ver Análise Completa
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <span className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4 text-xl font-bold">2</span>
                  As despesas agrupadas por elemento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6">
                  Este item analítico do orçamento visa a apresentar o quanto determinado município gasta por categorias econômicas 
                  (investimentos, materiais de consumo, despesas com pessoal, com a contratação de serviços de Pessoas Física e Jurídica, 
                  com o pagamento de dívidas de curto e longo prazo, etc).
                </p>
                <div className="bg-gray-100 rounded-lg p-4 mb-4">
                  <h4 className="font-bold mb-2">Evolução da despesa por natureza - Município de Araraquara</h4>
                  <p className="text-sm text-gray-600">Análise detalhada por categorias econômicas</p>
                </div>
                <Button className="w-full">
                  <PieChart className="mr-2" size={16} />
                  Ver Análise Completa
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Outras Informações Section */}
      <section id="outras-info" className="py-16 bg-orange-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Se você veio até aqui, que ótimo!
            </h2>
            <p className="text-xl text-gray-600">
              Sinal de que você quer saber mais.
            </p>
            <p className="text-lg text-gray-600 mt-4">
              O pessoal do TOM Web Araraquara-SP organizou outras informações sobre a gestão pública que você pode consultar abaixo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <Building className="text-green-600" size={32} />
                </div>
                <CardTitle className="text-green-600">Compras Públicas</CardTitle>
                <CardDescription>De equipamentos, bens e serviços</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Compras públicas é todo o procedimento realizado pela Administração Pública, em conformidade com a legislação pertinente em vigor, 
                  para efetuar a compra de equipamentos, bens, inclusive a contratação de serviços por pessoas físicas ou jurídicas.
                </p>
                <Button className="w-full" variant="outline">
                  <ExternalLink className="mr-2" size={16} />
                  Clique aqui
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-blue-600" size={32} />
                </div>
                <CardTitle className="text-blue-600">Execução Orçamentária</CardTitle>
                <CardDescription>Receitas e Despesas em Tempo Real</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  De acordo com a Lei Complementar 131/2009, os governos da União, Estados e Municípios devem disponibilizar, 
                  em tempo real, informações porçamentárias sobre a execução orçamentária e financeira do respectivo ente governamental.
                </p>
                <Button className="w-full" variant="outline">
                  <ExternalLink className="mr-2" size={16} />
                  Clique aqui
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="text-purple-600" size={32} />
                </div>
                <CardTitle className="text-purple-600">Painel Financeiro de Curto Prazo</CardTitle>
                <CardDescription>(em breve) Execução orçamentária mês a mês</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  O Painel Financeiro Municipal de Curto Prazo tem por finalidade apresentar o comportamento orçamentário do município 
                  no período de 12 meses do corrente ano.
                </p>
                <Button className="w-full" variant="outline">
                  <ExternalLink className="mr-2" size={16} />
                  Clique aqui
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader className="text-center">
                <div className="mx-auto mb-2 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <MapPin className="text-orange-600" size={24} />
                </div>
                <CardTitle className="text-orange-600 text-lg">Cidade</CardTitle>
                <CardDescription>História de Araraquara</CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader className="text-center">
                <div className="mx-auto mb-2 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Building className="text-blue-600" size={24} />
                </div>
                <CardTitle className="text-blue-600 text-lg">Estrutura Administrativa</CardTitle>
                <CardDescription>Lei Municipal nº 8.867, de 6 de janeiro de 2017</CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader className="text-center">
                <div className="mx-auto mb-2 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <FileText className="text-green-600" size={24} />
                </div>
                <CardTitle className="text-green-600 text-lg">Lei Orgânica Municipal</CardTitle>
                <CardDescription>Você conhece a história da criação da Lei Orgânica do Município de Araraquara?</CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow bg-white">
              <CardHeader className="text-center">
                <div className="mx-auto mb-2 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Users className="text-purple-600" size={24} />
                </div>
                <CardTitle className="text-purple-600 text-lg">Câmara Municipal</CardTitle>
                <CardDescription>Endereços e horário de Atendimento</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Card className="bg-white max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-800">Lei de Acesso à Informação</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6">
                  Você, cidadão, exercite seu direito de acesso a informação! Como?
                </p>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <ExternalLink className="mr-2" size={16} />
                  Clique aqui e aprenda a solicitar uma informação
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Card className="bg-white max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-800">Recursos de apoio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Suporte técnico sobre os termos orçamentários assim como outros materiais, glossários, vídeos didáticos, etc.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-16 bg-gradient-to-r from-purple-600 to-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Gostou do que viu aqui?</h2>
              <h3 className="text-2xl mb-8">
                Quer fazer um TOM Web da Prefeitura ou da Câmara da sua cidade?
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="grid grid-cols-6 gap-2 mb-8">
                  {[...Array(36)].map((_, i) => (
                    <div key={i} className="w-12 h-12 bg-white/20 rounded"></div>
                  ))}
                </div>
              </div>

              <div>
                <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white text-2xl">ENTRE EM CONTATO</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <Input
                          type="email"
                          placeholder="Email *"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="bg-white/10 border-white/30 text-white placeholder:text-white/70"
                        />
                      </div>
                      <div>
                        <Textarea
                          placeholder="Mensagem"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          rows={4}
                          className="bg-white/10 border-white/30 text-white placeholder:text-white/70"
                        />
                      </div>
                      <Button 
                        type="submit" 
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold"
                      >
                        ENVIAR
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <div className="mt-8 text-center">
                  <h4 className="text-xl font-bold mb-4">COMPARTILHE</h4>
                  <Button variant="outline" className="bg-blue-600 hover:bg-blue-700 text-white border-blue-600">
                    Compartilhar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 TOM Web Araraquara - Transparência Orçamentária Municipal
          </p>
          <p className="text-gray-400 mt-2">
            Desenvolvido para promover a transparência e o controle social do gasto público
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

