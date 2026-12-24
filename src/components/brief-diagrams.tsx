const stakeholders = [
  { who: "Owner", does: "Adds the beautician" },
  { who: "Beautician", does: "Saves the client phone" },
  { who: "Client", does: "Pays and gives phone" },
  { who: "Cashier", does: "Rings a normal ticket" },
  { who: "Worker", does: "Matches the phone" },
  { who: "Beautician", does: "Count goes up by 1" },
] as const;

export function StakeholderFlow() {
  return (
    <ol className="stake-flow reveal-stagger">
      {stakeholders.map((step, index) => (
        <li className="stake-step" key={`${step.who}-${step.does}`}>
          <span className="stake-index">{index + 1}</span>
          <p className="stake-who">{step.who}</p>
          <h3>{step.does}</h3>
        </li>
      ))}
    </ol>
  );
}

export function SystemDiagram() {
  return (
    <figure className="arch reveal">
      <figcaption className="sr-only">
        Beautician app and admin write to Supabase. Lightspeed and TapMango
        feed the worker, which copies sales and phones into Supabase. The
        register stays independent.
      </figcaption>

      <div className="arch-board">
        <div className="arch-row arch-apps">
          <div className="arch-node">
            <p className="arch-role">Beautician</p>
            <strong>Beautician app</strong>
            <span>Saves the phone</span>
          </div>
          <div className="arch-link" aria-hidden="true">
            <span>writes</span>
          </div>
          <div className="arch-node arch-hub">
            <p className="arch-role">Record</p>
            <strong>Supabase</strong>
            <span>Pending phone and count</span>
          </div>
          <div className="arch-link arch-link-back" aria-hidden="true">
            <span>writes</span>
          </div>
          <div className="arch-node">
            <p className="arch-role">Owner</p>
            <strong>Admin</strong>
            <span>Adds partners, Combined sales</span>
          </div>
        </div>

        <div className="arch-stem" aria-hidden="true">
          <span>copies feeds</span>
        </div>

        <div className="arch-node arch-worker">
          <p className="arch-role">Always on</p>
          <strong>Worker</strong>
          <span>Reads both feeds, then counts</span>
        </div>

        <div className="arch-stem" aria-hidden="true">
          <span>reads</span>
        </div>

        <div className="arch-branch" aria-hidden="true">
          <i />
          <i />
        </div>

        <div className="arch-row arch-feeds">
          <div className="arch-node">
            <p className="arch-role">Cashier</p>
            <strong>Lightspeed</strong>
            <span>Owns the sale</span>
          </div>
          <div className="arch-node">
            <p className="arch-role">Client</p>
            <strong>TapMango</strong>
            <span>Keeps shopper points</span>
          </div>
        </div>
      </div>
    </figure>
  );
}
