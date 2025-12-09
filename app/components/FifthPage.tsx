import { FaCheck } from "react-icons/fa";

export default function FifthPage() {
  return (
    <div className="bg-gray-50 text-black px-4 mb-0 pt-20 mt-0">
      {/* Título */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-green-700">
          Planos e Preços
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          Escolha o plano ideal para o volume de notificações da sua empresa
        </p>
      </div>

      {/* CARDS CONTAINER */}
      <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap justify-center gap-6">
        {/* CARD 1 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm w-full md:w-[48%] lg:w-1/3">
          <div className="text-center pb-8">
            <h2 className="font-black text-xl">Starter</h2>
            <p className="text-gray-500">Para pequenas empresas</p>
            <div className="flex justify-center items-end gap-1">
              <h1 className="text-5xl font-bold">R$ 199</h1>
              <p className="text-lg text-gray-500">/mês</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              "100 notificações/mês",
              "Geração por IA",
              "Assinatura jurídica OAB",
              "Rastreamento básico",
              "Suporte por email",
            ].map((item) => (
              <div className="flex items-start gap-3" key={item}>
                <FaCheck className="text-green-500" />
                <p className="text-gray-500">{item}</p>
              </div>
            ))}

            <button className="bg-blue-600 w-full py-3 rounded-xl text-white hover:bg-blue-500 transition cursor-pointer">
              Assinar agora
            </button>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="bg-blue-600 text-white rounded-2xl p-6 shadow-sm w-full md:w-[48%] lg:w-1/3 relative">
          {/* selo */}
          <div
            className="bg-green-600 text-white rounded-full text-center text-sm px-4 py-1 w-fit 
            font-semibold absolute left-1/2 -translate-x-1/2 -top-4"
          >
            Mais Popular
          </div>

          <div className="text-center pb-8">
            <h2 className="font-black text-xl">Professional</h2>
            <p className="text-gray-200">Para empresas em crescimento</p>
            <div className="flex justify-center items-end gap-1">
              <h1 className="text-5xl font-bold">R$ 499</h1>
              <p className="text-lg text-gray-200">/mês</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              "500 notificações/mês",
              "Geração por IA",
              "Assinatura jurídica OAB",
              "Dashboard Interativo",
              "Suporte prioritário",
              "Planilha de Integração",
              "Relatórios personalizados",
            ].map((item) => (
              <div className="flex items-start gap-3" key={item}>
                <FaCheck className="text-white" />
                <p className="text-gray-200">{item}</p>
              </div>
            ))}

            <button className="bg-green-600 w-full py-3 rounded-xl hover:bg-green-700 transition cursor-pointer">
              Assinar agora
            </button>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm w-full md:w-[48%] lg:w-1/3">
          <div className="text-center pb-8">
            <h2 className="font-black text-xl">Enterprise</h2>
            <p className="text-gray-500">Para grandes operações</p>
            <div className="flex justify-center items-end gap-1">
              <h1 className="text-5xl font-bold">R$ 1.199</h1>
              <p className="text-lg text-gray-500">/mês</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              "1.500 notificações/mês",
              "Geração por IA",
              "Assinatura jurídica OAB",
              "Dashboard Interativo",
              "Suporte 24/7",
              "Planilha de Integração",
              "Relatórios personalizados",
              "Gerente de conta dedicado",
              "SLA garantido",
            ].map((item) => (
              <div className="flex items-start gap-3" key={item}>
                <FaCheck className="text-green-500" />
                <p className="text-gray-500">{item}</p>
              </div>
            ))}

            <button className="bg-blue-600 w-full py-3 rounded-xl text-white hover:bg-blue-500 transition cursor-pointer">
              Assinar agora
            </button>
          </div>
        </div>
      </div>

      <div className="text-center mt-12  pb-20">
        <p className="mb-4 text-gray-500">
          Precisa de um volume maior de notificações?
        </p>
        <button className="border border-gray-300 py-3 bg-white px-8 rounded-md hover:bg-green-700 hover:text-white transition cursor-pointer">
          Agendar reunião para Plano Personalizado
        </button>
      </div>
    </div>
  );
}
