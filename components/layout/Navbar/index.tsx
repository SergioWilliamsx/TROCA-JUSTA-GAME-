"use client";

import { styled } from "styled-components";
import { LogoComponent } from "../../ui/ux/logo";
import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "INÍCIO", href: "#inicio" },
  { label: "O DILEMA E A ARQUITETURA", href: "#dilema" },
  { label: "O PROTOCOLO NA PRÁTICA", href: "#protocolo" },
  { label: "PROVAS E DESEMPENHO", href: "#provas" },
  { label: "O ARTIGO", href: "#artigo" },
];

const NavContainer = styled.nav`
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    width: 100%;
    max-width: 1440px;
    min-height: 100px;
    height: auto;
    align-items: center;
    justify-content: space-between;
    gap: 16px 24px;
    padding: 20px 50px;
    margin: 0 auto;

    @media (max-width: 1008px) {
        position: relative;
        flex-direction: column;
        flex-wrap: nowrap;
        align-items: flex-start;
        min-height: auto;
        height: auto;
        padding: 20px;
        gap: 16px;
        justify-content: flex-start;

        &::after {
            content: "";
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            border-bottom: 1px solid #264330;
        }

        & > :nth-child(3) {
            margin-top: 32px;
        }
    }
`;

const GuiaH3 = styled.h3`
    font-family: "IBM Plex Mono", monospace;
    font-weight: 400;
    font-style: normal;
    font-size: 11px;
    height: fit-content;
    line-height: 15.9px;
    color: #A1ACA2;
    margin: 0;
`;

const NavItemsContainer = styled.ul`
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    min-height: 18px;
    gap: 10px 16px;
    padding: 0;
    margin: 0;
    list-style: none;

    li {
        font-family: "IBM Plex Mono", monospace;
        font-weight: 400;
        font-style: normal;
        font-size: 12px;
        line-height: 17.4px;
        color: #A1ACA2;

        a {
            color: inherit;
            text-decoration: none;
        }

        a:hover,
        &.selected a {
            color: #00ff41;
        }

        &.selected a::before {
            content: "[ ";
        }

        &.selected a::after {
            content: " ]";
        }
            
    }

    @media (max-width: 1008px){
        flex-direction: column;
        gap: 13px;
    }
`;

export function Navbar() {
    const [selectedHref, setSelectedHref] = useState("#inicio");

    return (
        <NavContainer>
            <LogoComponent />
            <GuiaH3>UM GUIA PARA TROCAR DADOS SEM PRECISAR CONFIAR.</GuiaH3>
            <NavItemsContainer>
                {links.map((item) => (
                    <li
                        key={item.href}
                        className={item.href === selectedHref ? "selected" : undefined}
                    >
                        <Link href={item.href} onClick={() => setSelectedHref(item.href)}>
                            {item.label}
                        </Link>
                    </li>
                ))}
            </NavItemsContainer>
        </NavContainer>
    );
}