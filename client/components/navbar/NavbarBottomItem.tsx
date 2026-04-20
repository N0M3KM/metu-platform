import { Icon } from "@iconify/react";

interface NavbarBottomItemProps {
    key ?: string;
    icon ?: string;
    itemLabel : string
}

export default function NavbarBottomItem({key, icon, itemLabel} : NavbarBottomItemProps) {
    return <button
        key={key}
        className="flex items-center gap-2 text-white font-gotham font-medium text-[16px] whitespace-nowrap hover:text-metu-yellow transition-colors cursor-pointer group"
    >
        <Icon icon={icon} className="text-metu-yellow text-[18px] group-hover:scale-110 transition-transform"/>
        <span>{itemLabel}</span>
    </button>
}