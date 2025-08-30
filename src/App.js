import React from 'react';
import ContactForm from './components/ContactForm';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      <div className="relative max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl shadow-lg mb-6 animate-bounce-in">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-primary-800 to-primary-600 bg-clip-text text-transparent mb-4">
            Formulários Acessíveis
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Demonstração de melhores práticas para formulários com 
            <span className="font-semibold text-primary-600"> validação inteligente</span> e 
            <span className="font-semibold text-primary-600"> acessibilidade universal</span>
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl px-4 py-2 shadow-sm border border-white/30">
              <div className="text-2xl font-bold text-primary-600">100%</div>
              <div className="text-sm text-gray-600">Acessível</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl px-4 py-2 shadow-sm border border-white/30">
              <div className="text-2xl font-bold text-green-600">WCAG 2.1</div>
              <div className="text-sm text-gray-600">Compatível</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl px-4 py-2 shadow-sm border border-white/30">
              <div className="text-2xl font-bold text-purple-600">React</div>
              <div className="text-sm text-gray-600">Moderno</div>
            </div>
          </div>
        </header>
        
        <main className="space-y-8">
          <ContactForm />
          
          <section className="documentation">
            <h2>✨ Principais Recursos Implementados</h2>
            <div className="grid gap-4 mt-6">
              <div className="flex items-start gap-4 p-4 bg-white/40 rounded-xl border border-white/20">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Validação em Tempo Real</h3>
                  <p className="text-gray-600 text-sm">Campos são validados conforme o usuário interage, oferecendo feedback imediato</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-white/40 rounded-xl border border-white/20">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Acessibilidade WCAG 2.1</h3>
                  <p className="text-gray-600 text-sm">Labels semânticos, ARIA attributes e navegação completa por teclado</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-white/40 rounded-xl border border-white/20">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 3v10a2 2 0 002 2h6a2 2 0 002-2V7M7 7h10M10 11v6M14 11v6" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Formatação Automática</h3>
                  <p className="text-gray-600 text-sm">Telefone e CPF são formatados automaticamente durante a digitação</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-white/40 rounded-xl border border-white/20">
                <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Feedback Visual Inteligente</h3>
                  <p className="text-gray-600 text-sm">Estados visuais claros para erro, sucesso e carregamento</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-white/40 rounded-xl border border-white/20">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Suporte a Leitores de Tela</h3>
                  <p className="text-gray-600 text-sm">Mensagens de erro e ajuda anunciadas dinamicamente</p>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        {/* Footer */}
        <footer className="text-center mt-16 py-8 border-t border-white/20">
          <p className="text-gray-500 text-sm">
            Desenvolvido com ❤️ usando React.js e Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
