import Logo from "./Logo";
import Notification from "./Notification";

const Header = () => {
  return (
    <Header className="flex justify-between sticky top-0 left-0 bg-[#fcfcfd] py-4 px-5 z-100">
      <Logo />
      <Notification />
    </Header>
  );
};

export default Header;
