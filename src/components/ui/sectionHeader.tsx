const SectionHeader = ({ children }: { children: React.ReactNode }) => {
  return <span className="relative text-[#2e344d] -top-10 text-[20px] font-normal uppercase after:content-[''] after:absolute after:w-11 after:bg-cyan-500 after:h-[2px] after:left-0 after:-top-3" > {children} </span>
};

export default SectionHeader;