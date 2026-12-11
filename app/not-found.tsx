import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-padding bg-white">
      <div className="container-luga max-w-2xl text-center py-16">
        <p className="text-sm font-semibold uppercase tracking-wider text-luga-accent mb-3">
          Erro 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-luga-dark mb-4">
          Página não encontrada
        </h1>
        <p className="text-luga-text-secondary mb-8">
          O endereço que você acessou não existe ou foi movido. Volte para a
          página inicial ou agende uma demonstração do Luga ERP.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft size={16} />
            Voltar ao início
          </Link>
          <Link
            href="/demonstracao#formulario"
            className="btn-secondary inline-flex items-center gap-2"
          >
            Agendar demonstração
          </Link>
        </div>
      </div>
    </section>
  );
}
