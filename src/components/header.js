import React from "react"
import { Link } from "gatsby"
import styled from "styled-components"
import logo from "../images/formlogo.svg"

const Header = () => (
  <StyledHeader>
    <LogoLink to="/">
      <Logo src={logo} alt="Form ráðgjöf, forsíða" width="2400" height="1165" />
    </LogoLink>
    <StyledNav aria-label="Aðalvalmynd">
      <NavLink
        to="/projects/"
        activeClassName="active"
        partiallyActive
        data-testid="project_nav"
      >
        Verk
      </NavLink>
      <NavLink to="/about/" activeClassName="active" data-testid="about_nav">
        Stofan
      </NavLink>
    </StyledNav>
  </StyledHeader>
)

const StyledHeader = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 32px;
  padding: 24px var(--gutter);
`

const LogoLink = styled(Link)`
  line-height: 0;
`

const Logo = styled.img`
  width: clamp(104px, 11vw, 136px);
  height: auto;
`

const StyledNav = styled.nav`
  display: flex;
  gap: clamp(20px, 3vw, 40px);
  font-family: Gilroy-Medium, sans-serif;
  font-size: 18px;
`

const NavLink = styled(Link)`
  padding: 10px 0;
  &.active {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 8px;
  }
`

export default Header
