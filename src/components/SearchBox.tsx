export default function SearchBox({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <form action="/busca" method="get" role="search" className="search">
      <label htmlFor="q" className="sr">Buscar produtos</label>
      <input id="q" name="q" type="search" defaultValue={defaultValue} placeholder="Buscar remédio, vitamina…" autoComplete="off" enterKeyHint="search" maxLength={80} required />
      <button type="submit" className="btn btn-primary">Buscar</button>
    </form>
  );
}
