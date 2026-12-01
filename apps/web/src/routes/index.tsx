import { createFileRoute } from "@tanstack/react-router";

import BaseLayout from "@/components/layouts/base-layout";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<BaseLayout>
			<div className="px-[1.4svw] w-svw">
				<div className="bg-foreground text-background h-[86svh] w-full flex justify-center items-center rounded-xl">
					<div className="text-4xl flex gap-x-3 items-center font-semibold tracking-[-0.04em]">
						Moved to:{" "}
						<a
							href="https://mrbananaaa.dev"
							className="text-2xl block text-blue-700 bg-background px-4 py-2 rounded-lg hover:text-foreground! underline hover:bg-primary! transition-colors duration-300"
						>
							https://mrbananaaa.dev
						</a>
					</div>
				</div>
			</div>
		</BaseLayout>
	);
}
