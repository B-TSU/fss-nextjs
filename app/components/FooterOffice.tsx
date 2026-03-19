interface FooterOfficeProps {
  city: string;
  address: string;
  phone: string;
  phoneTel: string;
  fax: string;
  email: string;
}

export default function FooterOffice({ city, address, phone, phoneTel, fax, email }: FooterOfficeProps) {
  return (
    <address className="footer-office">
      <h3>{city} Office</h3>
      <p dangerouslySetInnerHTML={{ __html: address }} />
      <p>
        <a href={`tel:${phoneTel}`}>Phone: {phone}</a><br />Fax: {fax}
      </p>
      <p><a href={`mailto:${email}`}>{email}</a></p>
    </address>
  );
}
