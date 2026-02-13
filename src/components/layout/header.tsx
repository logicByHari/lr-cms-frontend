import { SidebarTrigger } from "../shadcn/ui/sidebar";

const AppHeader: React.FC = () => {
  return (
    <div className="py-4 px-5 shadow-2xs flex items-center justify-between">
      <SidebarTrigger />
      Header
    </div>
  );
};

export default AppHeader;
