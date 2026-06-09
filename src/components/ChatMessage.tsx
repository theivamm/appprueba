"use client";

interface ChatMessageProps {
  sender: "client" | "agent";
  text: string;
  time: string;
  isTemplate?: boolean;
  link?: string;
  linkText?: string;
}

export default function ChatMessage({ sender, text, time, isTemplate, link, linkText }: ChatMessageProps) {
  const isClient = sender === "client";

  return (
    <div className={`flex ${isClient ? "justify-start" : "justify-end"} mb-3`}>
      <div
        className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
          isClient
            ? "bg-[#e8f5e9] text-gray-800 rounded-bl-md"
            : "bg-gray-100 text-gray-800 rounded-br-md"
        }`}
      >
        {isTemplate && (
          <span className="text-xs font-medium text-[#8a85c0] block mb-1">
            Plantilla: recordatorio_pago_mensual_conta
          </span>
        )}
        <p className="whitespace-pre-wrap">{text}</p>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8a85c0] underline text-xs mt-1 block"
          >
            {linkText || link}
          </a>
        )}
        <p className="text-[10px] text-gray-400 mt-1 text-right">
          {time}
          {isClient && (
            <span className="ml-1 text-green-500">✔✔</span>
          )}
        </p>
      </div>
    </div>
  );
}
