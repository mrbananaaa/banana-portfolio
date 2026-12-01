import { GridCell } from "@/components/ui/grid/grid-cell";
import { GridContainer } from "@/components/ui/grid/grid-container";
import { Logo } from "@/components/ui/mrbananaaa-logo";

interface SiteHeaderProps extends React.ComponentProps<"nav"> {}

const LandingHeader = ({ ...props }: SiteHeaderProps) => {
	return (
		<nav {...props} className="bg-foreground">
			<GridContainer>
				<GridCell className="px-0 py-7">
					<nav className="flex items-center justify-center">
						<a href="https://mrbananaaa.dev" className="block">
							<div className="size-8">
								{" "}
								<Logo />
							</div>
						</a>
					</nav>
				</GridCell>
			</GridContainer>
		</nav>
	);
};

export default LandingHeader;
