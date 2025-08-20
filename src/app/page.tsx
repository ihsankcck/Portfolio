import Container from "@/components/ui/container";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/ui/sectionHeader";
import Text from "@/components/ui/text";
import Bubble from "@/components/Bubble/Bubble";

export default function Home() {
  return (
    <Container className="flex flex-col gap-[32px]">
      <Hero />
      <section>
        <SectionHeader>Yeteneklerim</SectionHeader>
        <Text>
          Frontend developer olarak, modern web projelerinde etkili ve kullanıcı dostu arayüzler geliştirmek için HTML, CSS, JavaScript, React, Node.js gibi temel teknolojilerin yanı sıra, Pug, Sass, SCSS ve Tailwind CSS gibi araçlarla çalışıyorum. Bu teknolojilerle projeleri hızlandırıyor, kodun okunabilirliğini ve bakımını kolaylaştırıyorum.
        </Text>
        <Bubble />
      </section>
    </Container>
  );
}
