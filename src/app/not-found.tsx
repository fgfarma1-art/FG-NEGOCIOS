import Link from "next/link";
export default function NotFound() {
  return <div className="wrap section"><h1>Página não encontrada</h1><p>Não achamos o que você procura.</p><Link href="/" className="btn btn-primary btn-lg">Voltar ao início</Link></div>;
}
