import { RiNumbersLine } from "react-icons/ri";
import { FaCheck } from "react-icons/fa";
import { IoNewspaperOutline } from "react-icons/io5";

export default function FourthPage() {
  return (
    <section className="bg-white text-gray-500 px-6 py-24 mb-0">
      <div className="max-w-7xl mx-auto">
        {/* TÍTULO */}
        <div className="text-center mb-20">
          <h1 className="text-3xl lg:text-4xl font-bold text-black">
            Dashboard Completo e Intuitivo
          </h1>
          <p className="text-gray-500 text-2xl mt-4 max-w-2xl mx-auto">
            Gerencie todas as suas notificações judiciais em uma interface
            moderna e fácil de usar
          </p>
        </div>

        {/* GRID PRINCIPAL */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* COLUNA ESQUERDA — CARDS */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            {/* Card 1 */}
            <div className="flex gap-4 p-6 border border-black/5 rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-150 ease-in">
              <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0">
                <RiNumbersLine size={22} />
              </div>
              <div>
                <h2 className="font-bold text-black">Métricas em tempo real</h2>

                <p className="text-gray-500 text-sm mt-1">
                  Acompanhe todas as suas notificações com gráficos e
                  estatísticas detalhadas
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex gap-4 p-6 border border-black/5 rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-150 ease-in">
              <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0">
                <FaCheck size={22} />
              </div>
              <div>
                <h2 className="font-bold text-black">Controle de status</h2>
                <p className="text-gray-500 text-sm mt-1">
                  Visualize notificações enviadas, processadas e pendentes em um
                  só lugar
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex gap-4 p-6 border border-black/5 rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-150 ease-in">
              <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0">
                <IoNewspaperOutline size={22} />
              </div>
              <div>
                <h2 className="font-bold text-black">Gestão de anexos</h2>
                <p className="text-gray-500 text-sm mt-1">
                  Organize e gerencie todos os documentos e PDFs anexados às
                  notificações
                </p>
              </div>
            </div>
          </div>

          {/* COLUNA DIREITA — IMAGEM */}
          <div className="relative order-1 lg:order-2">
            <div
              className="
          bg-[url('/siteImage.png')]
          bg-cover bg-center bg-no-repeat
          w-full h-72 sm:h-96 lg:h-[480px]
          rounded-2xl transition-all duration-150 ease-in-out
          shadow-[0_10px_120px_rgba(59,130,246,0.35)] 
        "
            />
          </div>
        </div>

        {/* CHIP FINAL */}
        <div className="mt-20 flex justify-center">
          <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-blue-100 text-sm text-black/80 border border-gray-300 font-semibold">
            <FaCheck size={14} className="text-blue-600" />
            Interface 100% responsiva e acessível de qualquer dispositivo
          </div>
        </div>
      </div>
    </section>
  );
}
