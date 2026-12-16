export default function JsonLd({ data }: { data: object }) {
  // JSON.stringify + escape de "<" evita quebrar o <script> (XSS)
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
