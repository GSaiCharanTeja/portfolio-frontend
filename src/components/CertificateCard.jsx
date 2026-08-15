function CertificateCard({
  title,
  issuer,
  date,
  description,
  credentialUrl,
}) {
  return (
    <article className="certificate-card">

      <div className="certificate-date">
        {date}
      </div>

      <h2>{title}</h2>

      <h3>{issuer}</h3>

      {description && (
        <p>{description}</p>
      )}

      {credentialUrl && (
        <a
          href={credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="certificate-link"
        >
          View Credential →
        </a>
      )}

    </article>
  );
}

export default CertificateCard;