import NavbarBottomItem from "../NavbarBottomItem"

export default function CategoriesMenu() {
    return (
        <div className="relative z-10 h-[47px] w-full bg-black/28 backdrop-blur-[5px] flex items-center px-[89px]">
          <div className="flex items-center gap-12 mx-auto">
            <NavbarBottomItem itemLabel='All'/>
            <NavbarBottomItem itemLabel='-50% Discount' icon='mdi:tag-outline'/>
            <NavbarBottomItem itemLabel='3D Mode' icon='mdi:cube-outline'/>
            <NavbarBottomItem itemLabel='Gaming' icon='mdi:controller'/>
            <NavbarBottomItem itemLabel='Services' icon='mdi:tools'/>
            <NavbarBottomItem itemLabel='Courses' icon='mdi:school'/>
            <NavbarBottomItem itemLabel='Artworks' icon='mdi:palette'/>
            <NavbarBottomItem itemLabel='Plug-in' icon='mdi:power-plug'/>
            <NavbarBottomItem itemLabel='Others' icon='mdi:dots-horizontal'/>
          </div>
        </div>
    )
}