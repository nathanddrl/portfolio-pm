import { Overline } from "../ui/Overline";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section
      style={{
        padding: "96px 32px 80px",
        maxWidth: 1200,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr",
        gap: 48,
        alignItems: "center",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <Overline>Product Manager</Overline>
        <h1
          style={{
            fontFamily: "var(--font-display), ui-serif, Georgia, serif",
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
            margin: 0,
            color: "var(--fg-1)",
            textWrap: "balance",
          } as React.CSSProperties}
        >
          Le sens avant la complexité.
          <br />
          Clair, utile, 
          <em style={{ fontStyle: "italic", color: "var(--brand)" }}> humain</em>.
        </h1>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <p
            style={{
              fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
              fontSize: 19,
              lineHeight: 1.55,
              color: "var(--fg-2)",
              margin: 0,
              maxWidth: "52ch",
            }}
          >
            J'ai passé 3 ans à construire des produits en startup, côté code. Maintenant côté stratégie, avec la même obsession pour ce qui fonctionne vraiment.
          </p>
          <p
            style={{
              fontFamily: "var(--font-sans), ui-sans-serif, sans-serif",
              fontSize: 19,
              lineHeight: 1.55,
              color: "var(--fg-2)",
              margin: 0,
              maxWidth: "52ch",
            }}
          >
            J&apos;aime comprendre les problèmes avant de les résoudre, trouver l&apos;option qui tient à long terme, et travailler avec des gens qui ont envie de construire quelque chose qui compte.
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
          <Button size="lg" icon="arrowRight" href="/cv-nathan-dudreuil.pdf" target="_blank">
            Voir le CV
          </Button>
          <Button size="lg" variant="secondary" icon="arrowRight" href="/contact">
            Me contacter
          </Button>
        </div>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: "relative",
          aspectRatio: "1 / 1",
          borderRadius: 28,
          overflow: "hidden",
          background: "linear-gradient(160deg, #FFE2DC 0%, #F9D5A0 38%, #F7B7A3 65%, #A2C2E0 100%)",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "18%",
            top: "22%",
            width: "64%",
            aspectRatio: "1",
            borderRadius: "50%",
            background: "radial-gradient(circle at 35% 30%, #FFFFFF 0%, #FF6F61 55%, #C2453A 100%)",
            filter: "drop-shadow(0 16px 32px rgba(194,69,58,0.25))",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: "32%",
            height: 2,
            background: "rgba(31,27,22,0.3)",
          }}
        />
      </div>
    </section>
  );
}
