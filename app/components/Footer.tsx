import { MdOutlineEmail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { CiPhone } from "react-icons/ci";

export default function Footer() {
  return (
    <footer className="bg-blue-600 text-gray-300 pt-12 pb-6 font-sans">
      {/* CONTEÚDO PRINCIPAL */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* COLUNA 1 – Marca */}
        <div>
          <h2 className="text-2xl font-bold mb-2 text-white">Jus Avisa</h2>
          <p className="">Tecnologia e advocacia trabalhando juntas.</p>
          <p className="text-gray-300 mt-2 text-sm">CNPJ: 63.505.434/0001-63</p>
        </div>

        {/* COLUNA 2 – Links Úteis */}
        <div>
          <h3 className="font-bold text-lg mb-3 text-white">Links Úteis</h3>
          <ul className="space-y-2">
            <li className="hover:text-white transition-colors cursor-pointer">
              Sobre Nós
            </li>
            <li className="hover:text-white transition-colors cursor-pointer">
              Como Funciona
            </li>
            <li className="hover:text-white transition-colors cursor-pointer">
              Planos
            </li>
            <li className="hover:text-white transition-colors cursor-pointer">
              FAQ
            </li>
          </ul>
        </div>

        {/* COLUNA 3 – Contato */}
        <div>
          <h3 className="font-bold text-lg mb-3 text-white">Contato</h3>

          <div className="space-y-3  text-sm">
            <div className="flex items-center gap-3">
              <span>
                <MdOutlineEmail size={20} />
              </span>
              <p className="cursor-pointer hover:text-white">
                contato@jusavisa.com.br
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span>
                <CiPhone size={20} />
              </span>
              <p className="cursor-pointer hover:text-white">(61) 98326-2255</p>
            </div>

            <div className="flex items-center gap-3">
              <span>
                <IoLocationOutline size={20} />
              </span>
              <p>Brasília, DF</p>
            </div>
          </div>
        </div>
      </div>

      {/* LINHA */}
      <div className="border-t border-white/20 mt-12 pt-4"></div>

      {/* RODAPÉ FINAL */}
      <div className="text-center text-sm  space-x-4 mb-2">
        <button className="hover:text-white transition-colors cursor-pointer">
          Termos de Uso
        </button>

        <span>•</span>

        <button className="hover:text-white transition-colors cursor-pointer">
          Política de Privacidade
        </button>
      </div>

      <p className="text-center text-xs ">
        © 2025 Jus Avisa. Todos os direitos reservados.
      </p>
    </footer>
  );
}
