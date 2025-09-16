import Logo from "@/components/ui/Logo";
import {
  FooterCompanyName,
  FooterContainer,
  FooterNavigationContainer,
  FooterWrapper,
} from "@/components/Footer/styled";
import popd from "@/assets/files/popd.pdf";
import po from "@/assets/files/po.pdf";

const Footer = () => (
  <FooterWrapper>
    <FooterContainer>
      <Logo />
      <FooterCompanyName>© СТОРУМ, 2024</FooterCompanyName>

      <FooterNavigationContainer>
        <a href={popd} target="_blank" rel="noreferrer">
          Публичная оферта
        </a>
        <a href={po} target="_blank" rel="noreferrer">
          Политика конфиденциальности
        </a>
        {/* <FooterNavigationItem>О нас</FooterNavigationItem> */}
        {/* <FooterNavigationItem>Курсы</FooterNavigationItem> */}
        {/* <FooterNavigationItem>Поиск</FooterNavigationItem> */}
      </FooterNavigationContainer>
    </FooterContainer>
  </FooterWrapper>
);

export default Footer;
