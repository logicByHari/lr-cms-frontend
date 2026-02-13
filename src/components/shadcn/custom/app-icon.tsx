import { cn } from "@/lib/shadcn/utils";
import { LucideIcon, LucideProps } from "lucide-react";

interface AppIconProps extends LucideProps {
  Icon: LucideIcon;
}

const AppIcon: React.FC<AppIconProps> = ({ Icon, className, ...props }) => {
  return <Icon className={cn("cursor-pointer", className)} {...props} />;
};

export default AppIcon;
