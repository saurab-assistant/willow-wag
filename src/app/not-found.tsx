import Link from "next/link";
export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#FFF6E9", color: "#232323", textAlign: "center", padding: "2rem", fontFamily: "var(--f-nunito), system-ui, sans-serif" }}>
      <div>
        <p style={{ display: "inline-block", background: "#FFC93C", color: "#232323", fontWeight: 900, padding: ".35rem 1rem", borderRadius: "99px", transform: "rotate(-2deg)", border: "2px solid #232323" }}>404 · lost the scent</p>
        <h1 style={{ fontFamily: "var(--f-fredoka), sans-serif", fontSize: "clamp(2.6rem,7vw,4.5rem)", fontWeight: 600, margin: "1.2rem 0" }}>This page wandered off.</h1>
        <p style={{ color: "#5A5348", marginBottom: "2rem" }}>Probably chasing something in the park. The clubhouse, however, is right here.</p>
        <Link href="/willow-wag" style={{ background: "#C93A22", color: "#fff", padding: "1rem 2rem", borderRadius: "99px", fontWeight: 800, border: "2px solid #232323", boxShadow: "0 4px 0 #232323" }}>Back to Willow &amp; Wag →</Link>
      </div>
    </div>
  );
}
