"use client";

import { useState } from "react";

const faqs = [
  {
    question: "O que é uma notificação extrajudicial?",
    answer:
      "Uma notoficação extrajudicial é um documento formal enviado para comunicar uma parte sobre determinada situação antes de recorrer ao judiciário. É uma forma rápida e eficaz de resolver conflitos sem a necessidade de processos judiciais.",
  },
  {
    question: "As notificações têm validade jurídica?",
    answer:
      "Sim! Todas as notificações geradas pela Jus Avisa são assinadas digitalmente por advogados registrados na OAB, garantindo total validade jurídica e podendo ser utilizadas como prova em eventuais processos.",
  },
  {
    question: "Quanto tempo leva para gerar uma notificação?",
    answer:
      "Nossa IA gera a notificação em menos de 30 segundos após você preencher o formulário. Após a revisão e assinatura do advogado, o processo completo leva em média 2 minutos.",
  },
  {
    question: "Como funciona o rastreamento das notificações?",
    answer:
      "Você pode acompanhar todo o processo através do nosso dashboard: data e hora de envio, aviso de recebimento, confirmação de leitura e outros detalhes importantes para comprovar a entrega.",
  },
  {
    question: "Posso cancelar meu plano a qualquer momento?",
    answer:
      "Sim, não há fidelidade. Você pode cancelar seu plano quando quiser e continuará tendo acesso até o final do período já pago.",
  },
  {
    question: "Quais tipos de notificações posso enviar?",
    answer:
      "Você pode enviar diversos tipos de notificações: cobrança de dívidas, rescisão contratual, avisos de inadimplência, notificações trabalhistas, entre outras demandas jurídicas comuns no dia a dia empresarial.",
  },
  {
    question: "Preciso ter conhecimento jurídico para usar a plataforma?",
    answer:
      "Não! Nossa plataforma foi desenvolvida para ser simples e intuitiva. Basta preencher o formulário com as informações solicitadas e nossa IA, junto com nossos advogados, cuidará de todo o aspecto jurídico.",
  },
  {
    question:
      "O que acontece se eu exceder o limite de notificações do meu plano?",
    answer:
      "Você pode fazer upgrade para um plano superior a qualquer momento ou adquirir notificações adicionais conforme sua necessidade. Entre em contato com nosso suporte para opções personalizadas.",
  },
];

export default function SeventhPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white text-black/90 w-full px-6 py-24">
      {/* Texto principal */}
      <div className="text-center mb-16">
        <h1 className="text-5xl text-blue-600 font-bold">
          Perguntas frequentes
        </h1>
        <p className="text-gray-500 mt-3 text-xl">
          Tire suas dúvidas sobre nossos serviços
        </p>
      </div>

      {/* Conteúdo FAQ */}
      <div className="max-w-3xl mx-auto divide-y divide-gray-300">
        {faqs.map((faq, index) => (
          <div key={index} className="py-4">
            {/* Botão */}
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center text-left text-lg font-semibold focus:outline-none  cursor-pointer text-"
            >
              {faq.question}

              {/* Ícone */}
              <span className="ml-4 text-xl text-black/80">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {/* Painel */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index ? "max-h-96 mt-3" : "max-h-0"
              }`}
            >
              <p className="text-gray-500 leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
