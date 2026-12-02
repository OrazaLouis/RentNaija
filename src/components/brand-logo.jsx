import rentNaijaLogo from "../assets/image.jsx/RentNaija-logo.jpeg";

function BrandLogo({ href = "./index.html#home", className = "logo" }) {
  return (
    <a className={className} href={href} aria-label="RentNaija home">
      <img src={rentNaijaLogo} alt="" />
    </a>
  );
}

export default BrandLogo;
