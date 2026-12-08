import { HeroComponent } from "@/components/layout/Hero";
import { FaixaDeLeitura } from "@/components/layout/Pergunta";
import { Component01AsRegrasDaVida } from "@/components/layout/Regras";
import { Component02MundosPossVeis } from "@/components/layout/protocol";
import { Component03MedirOQuePareceVivo } from "@/components/layout/Provas";
import { Component041ContextualizacaoEObjetivos } from "@/components/layout/Contextualizacao";
import { Component042SinteseCientifica } from "@/components/layout/Sintese";
import { Component04OArtigo } from "@/components/layout/Artigo";

export default function Home() {
  return (
    <>
      <HeroComponent />
      <FaixaDeLeitura />
      <Component01AsRegrasDaVida />
      <Component02MundosPossVeis />
      <Component03MedirOQuePareceVivo />
      <Component041ContextualizacaoEObjetivos />
      <Component042SinteseCientifica />
      <Component04OArtigo />
      <Component041ContextualizacaoEObjetivos />
      <Component042SinteseCientifica />
    </>
  );
}
