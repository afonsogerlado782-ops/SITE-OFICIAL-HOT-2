
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shield, Lock, Eye, FileText } from "lucide-react";
import { BackButton } from "@/components/BackButton";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 relative">
      <BackButton className="text-gray-800 hover:bg-gray-100" />
      <div className="container mx-auto px-4">
        <div className="flex justify-center mb-8">
          <Link to="/" className="inline-block">
            <img src="/logo.png" alt="Match Flix" className="h-16 w-auto" />
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <FileText className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold text-gray-800">Política de Privacidade</h1>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              Última atualização: {new Date().toLocaleDateString('pt-BR')}
            </p>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Introdução
              </h2>
              <p className="text-gray-700 mb-4">
                A Match Flix ("nós", "nosso" ou "nossa") está comprometida em proteger sua privacidade. Esta Política de Privacidade explica como coletamos, usamos, compartilhamos e protegemos suas informações pessoais.
              </p>
              <p className="text-gray-700">
                Ao utilizar nossos serviços, você concorda com a coleta e uso de informações de acordo com esta política. As informações pessoais que coletamos são usadas apenas para fornecer e melhorar nosso serviço. Não usaremos ou compartilharemos suas informações com ninguém, exceto conforme descrito nesta Política de Privacidade.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary" />
                Informações que Coletamos
              </h2>
              <p className="text-gray-700 mb-4">
                Para uma melhor experiência, ao usar nosso serviço, podemos solicitar que você nos forneça certas informações pessoalmente identificáveis, incluindo, mas não se limitando a:
              </p>
              <ul className="list-disc pl-6 mb-4 text-gray-700">
                <li>Nome completo</li>
                <li>Endereço de e-mail</li>
                <li>Informações de pagamento</li>
                <li>Preferências de conteúdo</li>
              </ul>
              <p className="text-gray-700">
                As informações que solicitamos serão retidas por nós e usadas conforme descrito nesta política de privacidade.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" />
                Segurança
              </h2>
              <p className="text-gray-700 mb-4">
                Valorizamos sua confiança em nos fornecer suas informações pessoais, portanto, estamos nos esforçando para usar meios comercialmente aceitáveis de protegê-las. Mas lembre-se que nenhum método de transmissão pela internet, ou método de armazenamento eletrônico é 100% seguro e confiável, e não podemos garantir sua segurança absoluta.
              </p>
              <p className="text-gray-700">
                Utilizamos criptografia SSL em todas as transações para garantir que seus dados sejam transmitidos de forma segura.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Alterações a Esta Política de Privacidade</h2>
              <p className="text-gray-700 mb-4">
                Podemos atualizar nossa Política de Privacidade de tempos em tempos. Assim, recomendamos que você revise esta página periodicamente para quaisquer alterações. Notificaremos você sobre quaisquer alterações publicando a nova Política de Privacidade nesta página. Essas alterações são efetivas imediatamente após serem publicadas nesta página.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Contato</h2>
              <p className="text-gray-700 mb-4">
                Se você tiver alguma dúvida ou sugestão sobre nossa Política de Privacidade, não hesite em nos contatar.
              </p>
              <p className="text-gray-700">
                Email: <a href="mailto:contato@matchflix.com" className="text-primary hover:underline">contato@matchflix.com</a>
              </p>
            </section>
          </div>
        </motion.div>

        <div className="mt-8 text-center">
          <Link to="/" className="text-primary hover:underline text-sm">
            Voltar para a página inicial
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
