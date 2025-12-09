import { SlEnergy } from "react-icons/sl";
import { MdOutlineShield } from "react-icons/md";
import { TbTarget } from "react-icons/tb";
import { RiNumbersLine } from "react-icons/ri";

export default function SecondPage() {
  return (
    <div className="bg-white/96 text-black/90   justify-center mb-0  flex-col py-20 md:py-32 bg-muted/50 px-10">
      <p className="text-2xl font-bold text-center text-green-800 pt-20 mb-16 max-w-270 mx-auto md:text-4xl">
        Reduza litígios, acelere a recuperação de valores e diminua custos, com
        segurança, precisão e conformidade absoluta.
      </p>

      {/* Conteúdo da página */}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        <div className="p-6 bg-white/50 rounded-xl border-transparent shadow-xl justify-items-start hover:shadow-gray-400 transition-all duration-300 ease-in">
          <SlEnergy
            size={35}
            className="bg-blue-100 text-blue-600 rounded-xl h-14 w-14 p-3"
          />
          <h3 className="font-bold text-lg mb-6 mt-6">IA Nativa</h3>
          <p className="text-gray-500 text-sm text-left">
            Notificações geradas de forma rápida e inteligente através de
            inteligência artificial avançada, economizando tempo e recursos.
          </p>
        </div>

        <div className="p-6 bg-white/50 rounded-xl border-transparent shadow-xl justify-items-start hover:shadow-gray-400 transition-all duration-300 ease-in">
          <MdOutlineShield
            size={35}
            className="bg-blue-100 text-blue-600 rounded-xl h-14 w-14 p-3"
          />
          <h3 className="font-bold text-lg mb-6 mt-6">Respaldo Jurídico</h3>
          <p className="text-gray-500  text-sm text-left">
            Todas as notificações são assinadas por advogados autorizados pela
            OAB, garantindo total validade legal aos documentos.
          </p>
        </div>

        <div className="p-6 bg-white/50 rounded-xl border-transparent shadow-xl justify-items-start hover:shadow-gray-400 transition-all duration-300 ease-in">
          <TbTarget
            size={35}
            className="bg-blue-100 text-blue-600 rounded-xl h-14 w-14 p-3"
          />
          <h3 className="font-bold text-lg mb-6 mt-6">Rastreabilidade Total</h3>
          <p className="text-gray-500  text-sm text-left">
            Envio com rastreamento completo, permitindo acompanhar cada etapa da
            entrega e comprovar o recebimento.
          </p>
        </div>

        <div className="p-6 bg-white/50 rounded-xl border-transparent shadow-xl justify-items-start hover:shadow-gray-400 transition-all duration-300 ease-in">
          <RiNumbersLine
            size={35}
            className="bg-blue-100 text-blue-600 rounded-xl h-14 w-14 p-3"
          />
          <h3 className="font-bold text-lg mb-6 mt-6">Dashboard Completo</h3>
          <p className="text-gray-500  text-sm text-left">
            Acompanhe em tempo real o envio e o sucesso de todas as suas
            notificações através de um painel intuitivo com métricas detalhadas.
          </p>
        </div>
      </div>
    </div>
  );
}
