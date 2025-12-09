import { FaQuoteRight } from "react-icons/fa";

export default function SixthPage() {
  return (
    <div className="bg-white  px-8 mb-0 pb-20 m-auto w-full">
      {/* Cabeçalho */}
      <div className="text-center text-black pt-20">
        <h1 className="text-blue-700 text-3xl font-bold mb-4">
          O que nossos clientes dizem
        </h1>
        <h2 className="text-gray-500 mb-16 text-xl">
          Empresas que confiam em nossa solução para formalizar suas
          notificações
        </h2>
      </div>

      {/* GRID RESPONSIVO */}
      <div
        className="
          grid 
          grid-cols-1 
          md:grid-cols-2 
          gap-8 
          transition-all 
          duration-500
        "
      >
        {/* CARD */}
        {[
          {
            text: "Reduzimos em 40% o tempo gasto com notificações de inadimplência. A rastreabilidade total nos dá segurança jurídica e agilidade que não tínhamos antes.",
            initials: "MS",
            name: "Maria Silva",
            role: "Diretora financeira - Construtora Almeida",
          },
          {
            text: "A assinatura com OAB e o rastreamento completo transformaram nosso processo. Agora conseguimos comprovar todas as notificações enviadas com total respaldo legal.",
            initials: "CS",
            name: "Carlos Eduardo Santos",
            role: "Gerente Jurídico - Grupo Imobiliário Delta",
          },
          {
            text: "O dashboard interativo nos permite acompanhar todas as notificações em tempo real. Aumentamos nossa taxa de recuperação em 35% nos últimos 6 meses.",
            initials: "AR",
            name: "Ana Paula Rodrigues",
            role: "CEO - Locações Premium",
          },
          {
            text: "A geração por IA economiza horas da nossa equipe. O que levava dias agora é feito em minutos, mantendo a qualidade e o respaldo jurídico necessário.",
            initials: "RM",
            name: "Roberto Mendes",
            role: "Coordenador de Cobrança - Financeira Nacional",
          },
        ].map((card, i) => (
          <div
            key={i}
            className="
              text-gray-500 
              p-6 
              rounded-2xl 
              ring-1 
              ring-gray-100 
              space-y-3 
              shadow-sm 
              hover:shadow-lg 
              transition-all 
              duration-300
            "
          >
            <FaQuoteRight size={30} className="text-gray-200 mb-3" />
            <p>{card.text}</p>

            <div className="flex gap-3 items-center pt-2">
              <div className="bg-gray-200 rounded-full w-fit p-3 text-blue-700 font-semibold">
                {card.initials}
              </div>
              <div>
                <h3 className="font-bold text-black">{card.name}</h3>
                <p className="text-sm">{card.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
