import { Link } from "@/components/ui/link"
import { toUrl } from "@/lib/utils"
import {
	SidebarGroup,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar"
import { AVATAR_ALIGNED_ITEM } from "@/components/nav-user"
import { useCurrentUrl } from "@/hooks/use-current-url"
import type { NavItem } from "@/types"

export function NavMain({ items = [] }: { items: NavItem[] }) {
	const { isCurrentOrParentUrl } = useCurrentUrl()
	const { isMobile, setOpenMobile } = useSidebar()

	// Only the phone sheet closes after a click; on larger screens the
	// sidebar stays as the user left it.
	function closeSidebar(): void {
		if (isMobile) {
			setOpenMobile(false)
		}
	}

	return (
		<SidebarGroup className="px-2 py-0">
			<SidebarGroupLabel className="hidden md:block">
				Platform
			</SidebarGroupLabel>
			<SidebarMenu className="hidden md:block">
				{items.map((item) => (
					<SidebarMenuItem
						key={item.title}
						className="hidden md:block">
						<SidebarMenuButton
							asChild
							isActive={isCurrentOrParentUrl(item.href)}
							className={`justify-start ${AVATAR_ALIGNED_ITEM}`}
							tooltip={{ children: item.title }}>
							<Link
								href={toUrl(item.href)}
								onClick={closeSidebar}>
								{item.icon && <item.icon />}
								<span>{item.title}</span>
							</Link>
						</SidebarMenuButton>
					</SidebarMenuItem>
				))}
			</SidebarMenu>
		</SidebarGroup>
	)
}
