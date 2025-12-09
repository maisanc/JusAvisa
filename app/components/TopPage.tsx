import { FiArrowRight } from "react-icons/fi";
import { TbArrowMoveDownFilled } from "react-icons/tb";

export default function TopPage() {
  return (
    <div className="text-center flex-col justify-center p-6 max-w-4xl mx-auto text-white transition-all duration-200 ease-in-out h-screen min-h-200">
      <h1 className="sm:text-8xl mt-35 text-5xl font-bold  leading-tight text-green-500 md:text-8xl">
        Jus Avisa
      </h1>
      <p className="text-white  sm:text-4xl max-w-4xl mx-auto mt-2 text-2xl md:text-3xl mb-8 leading-relaxed font-semibold">
        Combinamos automação inteligente e rigor jurídico para o envio de
        notificações extrajudiciais em escala{" "}
      </p>
      <p className=" font-sans mt-10 text-lg mb-12 text-white/90 max-w-2xl mx-auto md:text-xl font-normal">
        Conte com nossa tecnologia para gerar documentos rápidos, revisados e
        assinados por advogados credenciados pela OAB, com rastreabilidade
        completa e dashboard de acompanhamento.
      </p>

      <div className="flex justify-center gap-4 text-white font-bold my-14">
        <button className="bg-green-600 px-10 py-3 rounded-xl hover:bg-green-700 hover:cursor-pointer  inline-flex items-center  gap-2 transition-all duration-200 ease-in-out">
          Comece seu teste grátis agora
          <FiArrowRight size={20} />
        </button>
        <button className="p-6 bg-white/10 backdrop-blur-none rounded-xl border border-white/20 hover:bg-white/20   px-10 py-3 hover:cursor-pointer transition-all duration-200 ease-in-out">
          Conhecer planos
        </button>
      </div>
      <TbArrowMoveDownFilled
        size={45}
        className="text-white/80  m-auto mb-10  bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce"
      />
    </div>
  );
}
