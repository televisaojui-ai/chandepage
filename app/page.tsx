import Image from "next/image";

export default function AfricanTeaDiabetesLandingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-red-50 font-sans">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-between bg-white px-6 py-10">

        {/* Hero */}
        <section className="mb-2 w-full text-center">
          <div className="rounded-lg bg-red-600 p-3">
            <h1 className="mb-3 text-4xl font-bold text-white">
              Fim da Diabetes!
            </h1>
            <p className="text-lg font-semibold text-white">
              ESTA RECEITA ESTÁ CAUSANDO POLÊMICAS EM MOÇAMBIQUE
            </p>
          </div>
        </section>

        {/* Vídeo */}
        <section className="mb-6 w-full">
          <div className="mx-auto mb-4 w-full max-w-md overflow-hidden rounded-xl bg-black shadow-2xl">
            <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
              <video
                controls
                preload="metadata"
                playsInline
                className="absolute left-0 top-0 h-full w-full"
                poster="/video-thumbnail.jpg"
              >
                <source
                  src="/document_5897663423725968377.mp4"
                  type="video/mp4"
                />
                Seu navegador não suporta vídeo.
              </video>
            </div>

            <div className="bg-red-800 p-3 text-center">
              <p className="text-sm font-semibold text-white">
                ▶️ ASSISTA AGORA: Descubra o segredo que os médicos não contam!
              </p>
            </div>
          </div>

          <div className="mt-6 w-full text-center">
            <button className="h-14 w-full max-w-md rounded-full bg-green-600 text-lg font-bold text-white hover:bg-green-700">
              ADQUIRIR A RECEITA ANTI-DIABETES
            </button>
            <p className="mt-2 text-sm text-gray-600">
              Descubra o segredo que está revolucionando o tratamento da diabetes
            </p>
          </div>
        </section>

        {/* Comentários */}
        <section className="mb-6 w-full">
          <div className="rounded-lg border border-gray-300 bg-white p-6">
            <h3 className="mb-6 text-center text-xl font-bold">
              COMENTÁRIOS:
            </h3>

            <Comment
              image="/imagem-3.jpeg"
              name="Maria Silva"
              time="18 minutos atrás"
              text="respondi as perguntas e descobri a principal causa da 
              minha diabetes, segui a receita direitinho e agora estou muito bem😭🙏"
              reactions="👍 32 ❤️ 28 😮 41"
            />

            <Comment
              image="/imagem-1.jpeg"
              name="João Santos"
              time="22 minutos atrás"
              text="estava desesperada nada funcionava, o meu maior problema eram formigueiros
              cansaco, cumpri com a receita durante 14 dias e hoje ja nao sinto nada,
              funciona de verdade 💪"
              reactions="👍 45 ❤️ 38 😊 52"
            />

            <Comment
              image="/imagem-2.jpeg"
              name="Ana Costa"
              time="15 minutos atrás"
              text="Pela primeira vez encontrei algo que funciona , e o melhor de tudo
              nem precisei comprar nada ,os ingredientes sao muito simples e eu
              ja tinha em casa✨"
              reactions="👍 56 ❤️ 47 😍 39"
            />
          </div>
        </section>

        {/* CTA */}
        <section className="w-full text-center">
          <p className="mb-6 text-lg font-bold text-red-800">
            Não espere mais um dia para sentir a diferença!
          </p>
          <button className="mb-4 h-14 w-full max-w-md rounded-full bg-red-600 text-lg font-bold text-white hover:bg-red-700">
            👉 QUERO ACESSAR A RECEITA COMPLETA AGORA!
          </button>
          <p className="text-sm text-red-700">
            Sua jornada para uma vida mais equilibrada começa HOJE
          </p>
        </section>

      </main>
    </div>
  );
}

function Comment({
  image,
  name,
  time,
  text,
  reactions,
}: {
  image: string;
  name: string;
  time: string;
  text: string;
  reactions: string;
}) {
  return (
    <div className="mb-4 rounded-lg bg-gray-50 p-4">
      <div className="mb-3 flex items-center">
        <div className="mr-3 h-10 w-10 overflow-hidden rounded-full">
          <Image src={image} alt={name} width={40} height={40} />
        </div>
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-gray-500">{time} · 🌍</p>
        </div>
      </div>
      <p className="mb-3 text-gray-700">{text}</p>
      <p className="text-sm text-gray-500">{reactions}</p>
    </div>
  );
}