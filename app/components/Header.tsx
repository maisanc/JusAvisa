export default function Header() {
  return (
    <header className="fixed top-4 w-full px-4 z-50">
      <div className="container mx-auto bg-white/80  rounded-2xl shadow-soft-lg ">
        <div className="max-w-6xl mx-auto px-15 py-2 flex items-center justify-between ">
          {/* LOGO + MENU VERDE (somente em telas grandes) */}
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold text-black/80">Jus Avisa</h1>

            {/* aparece só no desktop */}
            <div className="ml-4 hidden md:flex lg:flex space-x-2 text-black/80 gap-8 rounded-md px-2 py-1 transition-all duration-300 ease-in-out">
              <a
                href="#home"
                className="text-md font-sans  hover:text-blue-500  transition-all duration-200 ease-in-out"
              >
                Home
              </a>
              <a
                href="#quem-somos"
                className="text-md font-sans  hover:text-blue-500  transition-all duration-200 ease-in-out"
              >
                Quem somos
              </a>
              <a
                href="#contato"
                className="text-md font-sans  hover:text-blue-500  transition-all duration-200 ease-in-out"
              >
                Contato
              </a>
            </div>
          </div>

          {/* LOGIN E TESTE GRÁTIS */}
          <div className="flex gap-2">
            <a
              href="#Login"
              className="inline-flex items-center justify-center gap-2 rounded-2xl  text-black/80 text-md font-sans  hover:bg-green-600 hover:text-amber-50 hover:font-bold h-10 px-4 py-2 transition-all duration-100 ease-in-out"
            >
              Login
            </a>

            <a
              href="#sobre"
              className="inline-flex items-center justify-center gap-2 rounded-md text-md font-sans font-semibold bg-blue-600 hover:bg-blue-500 text-amber-50 h-10 px-4 py-2"
            >
              Teste grátis
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
