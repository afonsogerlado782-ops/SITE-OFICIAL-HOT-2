
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText, Shield, AlertTriangle, Check } from "lucide-react";
import { BackButton } from "@/components/BackButton";

const Terms = () => {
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
            <h1 className="text-3xl font-bold text-gray-800">Termos de Serviço</h1>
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
                Bem-vindo à Match Flix. Estes Termos de Serviço ("Termos") regem seu acesso e uso do site Match Flix, seus aplicativos e serviços (coletivamente, o "Serviço").
              </p>
              <p className="text-gray-700">
                Ao acessar ou usar o Serviço, você concorda em estar vinculado a estes Termos. Se você não concordar com alguma parte dos termos, não poderá acessar o Serviço.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-primary" />
                Elegibilidade
              </h2>
              <p className="text-gray-700 mb-4">
                O Serviço é destinado apenas para pessoas com idade igual ou superior a 18 anos. Ao acessar ou utilizar o Serviço, você declara e garante que tem pelo menos 18 anos de idade e que tem capacidade total para celebrar este contrato.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Contas</h2>
              <p className="text-gray-700 mb-4">
                Quando você cria uma conta conosco, você deve fornecer informações precisas, completas e atualizadas em todos os momentos. O não cumprimento disso constitui uma violação dos Termos, o que pode resultar no encerramento imediato de sua conta no Serviço.
              </p>
              <p className="text-gray-700 mb-4">
                Você é responsável por proteger a senha que você usa para acessar o Serviço e por quaisquer atividades ou ações sob sua senha, seja com nossa Serviço ou um serviço de terceiros.
              </p>
              <p className="text-gray-700">
                Você concorda em não divulgar sua senha a terceiros. Você deve nos notificar imediatamente após tomar conhecimento de qualquer violação de segurança ou uso não autorizado de sua conta.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-primary" />
                Conteúdo
              </h2>
              <p className="text-gray-700 mb-4">
                Nosso Serviço permite que você poste, vincule, armazene, compartilhe e disponibilize certas informações, textos, gráficos, vídeos ou outros materiais ("Conteúdo"). Você é responsável pelo Conteúdo que postar no ou através do Serviço, incluindo sua legalidade, confiabilidade e adequação.
              </p>
              <p className="text-gray-700">
                Ao postar Conteúdo no ou através do Serviço, você declara e garante que: (i) o Conteúdo é seu (você o possui) e/ou você tem o direito de usá-lo e conceder a nós os direitos e licença conforme previsto nestes Termos, e (ii) que a postagem de seu Conteúdo no ou através do Serviço não viola os direitos de privacidade, direitos de publicidade, direitos autorais, direitos contratuais ou quaisquer outros direitos de qualquer pessoa ou entidade.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Alterações</h2>
              <p className="text-gray-700 mb-4">
                Reservamo-nos o direito, a nosso exclusivo critério, de modificar ou substituir estes Termos a qualquer momento. Se uma revisão for material, tentaremos fornecer um aviso de pelo menos 30 dias antes que quaisquer novos termos entrem em vigor. O que constitui uma alteração material será determinado a nosso exclusivo critério.
              </p>
              <p className="text-gray-700">
                Ao continuar a acessar ou usar nosso Serviço após essas revisões se tornarem efetivas, você concorda em estar vinculado aos termos revisados. Se você não concordar com os novos termos, por favor, pare de usar o Serviço.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">Contato</h2>
              <p className="text-gray-700 mb-4">
                Se você tiver alguma dúvida sobre estes Termos, por favor entre em contato conosco.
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

export default Terms;
