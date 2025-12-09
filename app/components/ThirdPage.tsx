import { IoNewspaperOutline } from "react-icons/io5";
import { PiStarFour } from "react-icons/pi";
import { CiPen } from "react-icons/ci";
import { IoIosSend } from "react-icons/io";

export default function ThirdPage() {
  return (
    <div className="bg-white text-black/90 w-full p-10 flex-col text-center mb-0">
      {/* Texto principal */}
      <div>
        <h1 className="text-blue-700 font-bold text-5xl mt-28">
          Como Funciona
        </h1>
        <p className="text-gray-500 text-2xl mt-4 mb-16">
          Mande sua notificação em menos de 2 minutos.
        </p>
      </div>

      {/* Conteúdo da página */}
      <div className="relative bg-white gap-10 rounded-xl flex flex-col md:grid md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto mb-30">
        {/* Linha atrás dos círculos */}
        <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-linear-to-r from-blue-600/10 via-gray-500/30 to-blue-600/10"></div>

        {/* Blocos DRY */}
        {[
          {
            icon: <IoNewspaperOutline size={35} />,
            title: "1. Envie sua demanda",
            text: "Responda nosso formulário com informações sobre a notificação que deseja enviar.",
          },
          {
            icon: <PiStarFour size={50} />,
            title: "2. Geramos a notificação",
            text: "Em 30 segundos nossa IA cria uma notificação extrajudicial com leis aplicáveis.",
          },
          {
            icon: <CiPen size={50} />,
            title: "3. Assinatura jurídica",
            text: "Um advogado autorizado pela OAB assina digitalmente garantindo validade legal.",
          },
          {
            icon: <IoIosSend size={50} />,
            title: "4. Envio rastreável",
            text: "Acompanhe data, horário, aviso de recebimento, confirmação de leitura e mais.",
          },
        ].map((item, i) => (
          <div key={i} className="px-4">
            <div className="bg-blue-600 mx-auto text-white font-bold w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-strong relative z-10">
              {item.icon}
            </div>

            <h2 className="font-bold text-2xl mb-4">{item.title}</h2>
            <p className="text-black/55 mb-10">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
