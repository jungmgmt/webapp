export function PhoneStage() {
  return (
    <div className="hero-stage" aria-hidden="true">
      <div className="hero-arc" />
      <div className="float-card float-left">
        <p className="label">TapMango or Lightspeed</p>
        <p className="value">Same phone matched</p>
      </div>
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-screen">
          <p className="phone-kicker">Lux Pro</p>
          <p className="phone-title">Your referrals</p>
          <p className="phone-meta">(702) 555-0100 · Decatur</p>
          <p className="phone-count">2 referrals counted</p>
          <div className="phone-cta">New referral</div>
          <div className="phone-card">
            <div className="phone-card-row">
              <strong>(702) 555-0148</strong>
              <span className="chip chip-pending">Pending</span>
            </div>
            <p className="phone-note">Waiting on checkout</p>
          </div>
          <div className="phone-card">
            <div className="phone-card-row">
              <strong>(702) 555-0192</strong>
              <span className="chip chip-complete">Complete</span>
            </div>
            <p className="phone-note">Counted as 1</p>
          </div>
        </div>
      </div>
      <div className="float-card float-right">
        <p className="label">Beautician reward</p>
        <p className="value">Count goes up by 1</p>
      </div>
    </div>
  );
}
