import Container from "./ui/container";

const Hero = () => {
  return <section className="section relative h-[100vh]">
  <Container>
    <div className="flex flex-col justify-start ml-[10vw] pt-[20vh] items-start h-full">
      <div className=" ">
        <h3 className='text-[#adadb1] text-sm font-normal'>İHSAN KÜCCÜK</h3>
      </div>
      <h1 className='text-[70px] text-[#2e344d] leading-8 mt-16 font-medium'>Bir Web Geliştirici </h1>
      <h1 className='text-[70px] text-[#2e344d] font-medium'>Front-End Developer </h1>
      <p className="max-w-[600px] text-start mt-12 text-base leading-7 text-[#adadb1] ">Modern web teknolojileriyle kullanıcı dostu, performanslı ve estetik arayüzler tasarlayan bir frontend developer'ım. Kodlamada yaratıcılığı ve fonksiyonelliği bir araya getirerek, her projede benzersiz deneyimler sunmayı hedefliyorum.</p>
    </div>
  </Container>
</section>
};

export default Hero;