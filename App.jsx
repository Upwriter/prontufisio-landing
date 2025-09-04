import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { CheckCircle, Calendar, DollarSign, FileText, Users, Clock, TrendingUp, Shield } from 'lucide-react'
import './App.css'

// Importando as imagens
import heroImage from './assets/hero-image.png'
import problemImage from './assets/problem-image.png'
import solutionImage from './assets/solution-image.png'
import differentialsImage from './assets/differentials-image.png'
import testimonialImage from './assets/testimonial-image.png'
import ctaFinalImage from './assets/cta-final-image.png'

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Prontuários e Evoluções em Dia, 
                <span className="text-emerald-600"> Sem Burocracia</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Com o ProntuFisio, sua clínica ganha organização, padronização e mais tempo para o que importa: cuidar dos pacientes.
              </p>
              <Button 
                size="lg" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Teste grátis por 14 dias
              </Button>
            </div>
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Clínica de fisioterapia moderna" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problema Section */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src={problemImage} 
                alt="Fisioterapeuta sobrecarregado" 
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                Você reconhece esses problemas?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock className="w-4 h-4 text-red-600" />
                  </div>
                  <p className="text-lg text-gray-700">
                    Horas perdidas preenchendo evoluções para o CREFITO.
                  </p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <FileText className="w-4 h-4 text-red-600" />
                  </div>
                  <p className="text-lg text-gray-700">
                    Prontuários desatualizados e risco de multas.
                  </p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Users className="w-4 h-4 text-red-600" />
                  </div>
                  <p className="text-lg text-gray-700">
                    Pacientes só querem ser atendidos por você, e não pela equipe.
                  </p>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <DollarSign className="w-4 h-4 text-red-600" />
                  </div>
                  <p className="text-lg text-gray-700">
                    Convênios ocupam a agenda e rendem pouco.
                  </p>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
                <p className="text-lg font-semibold text-gray-900">
                  Você não precisa mais viver essa sobrecarga. O ProntuFisio resolve isso para você.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solução Section */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Como o ProntuFisio Funciona
            </h2>
            <p className="text-xl text-gray-600">
              Simplifique sua rotina com nossa solução completa
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-emerald-50 border-emerald-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Evoluções Automáticas
                </h3>
                <p className="text-gray-700">
                  Evoluções geradas a partir do prontuário do paciente, sempre em dia.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-emerald-50 border-emerald-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Agendamento Inteligente
                </h3>
                <p className="text-gray-700">
                  Organize atendimentos individuais ou em grupo no mesmo horário.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-emerald-50 border-emerald-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Gestão Financeira Clara
                </h3>
                <p className="text-gray-700">
                  Veja quais horários e pacientes trazem mais faturamento.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <img 
              src={solutionImage} 
              alt="Interface do ProntuFisio" 
              className="rounded-2xl shadow-xl mx-auto max-w-4xl w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section className="bg-blue-50 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-gray-900">
                Diferenciais do ProntuFisio
              </h2>
              <p className="text-xl text-gray-600">
                Não é só mais um sistema. É a solução que você precisa.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <p className="text-lg text-gray-700">
                    Evoluções automáticas prontas para o CREFITO.
                  </p>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <p className="text-lg text-gray-700">
                    Agendamento coletivo exclusivo para convênios.
                  </p>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <p className="text-lg text-gray-700">
                    Relatórios de rentabilidade por horário.
                  </p>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <p className="text-lg text-gray-700">
                    Lembretes automáticos para pacientes e guias de convênio.
                  </p>
                </div>
              </div>

              <div className="bg-emerald-100 p-6 rounded-xl">
                <p className="text-lg font-semibold text-emerald-800">
                  Gestão leve e organizada para clínicas de fisioterapia.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src={differentialsImage} 
                alt="Comparação clínica desorganizada vs organizada" 
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              O que nossos clientes dizem
            </h2>
            <p className="text-xl text-gray-600">
              Fisioterapeutas que já transformaram suas clínicas
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gray-50 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <img 
                    src={testimonialImage} 
                    alt="Dr. Felipe" 
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-lg text-gray-700 mb-4 italic">
                      "Consigo entregar todas as evoluções no prazo sem perder tempo digitando."
                    </p>
                    <div>
                      <p className="font-semibold text-gray-900">Dr. Felipe</p>
                      <p className="text-gray-600">Fisioterapeuta</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-50 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <img 
                    src={testimonialImage} 
                    alt="Dra. Ana" 
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-lg text-gray-700 mb-4 italic">
                      "O agendamento coletivo salvou minha clínica de convênios."
                    </p>
                    <div>
                      <p className="font-semibold text-gray-900">Dra. Ana</p>
                      <p className="text-gray-600">Fisioterapeuta</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="bg-emerald-600 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={ctaFinalImage} 
            alt="Clínica organizada" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl font-bold text-white mb-6">
            Sua clínica organizada e sem burocracia começa agora.
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Teste grátis por 14 dias o ProntuFisio e sinta a diferença.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
          >
            Quero testar agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">ProntuFisio</h3>
          <p className="text-gray-400 mb-6">
            Gestão inteligente para clínicas de fisioterapia
          </p>
          <div className="flex justify-center items-center space-x-2 text-gray-400">
            <Shield className="w-4 h-4" />
            <span>Seus dados seguros e protegidos</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

