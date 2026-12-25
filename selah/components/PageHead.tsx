import Symbol, { type SymbolId } from './Symbol';

/** The green band at the top of each section, with its symbol rising behind the title. */
export default function PageHead({ title, lede, symbol, children }: { title: string; lede: string; symbol: SymbolId; children?: React.ReactNode }) {
  return (
    <header className="head">
      <div className="wrap head-in">
        <div className="head-text">
          <h1>{title}</h1>
          <p>{lede}</p>
          {children}
        </div>
        <Symbol s={symbol} size="100%" className="head-sym" />
      </div>
    </header>
  );
}
